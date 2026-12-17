import mongoose from "mongoose";
import Contribution from "../models/Contribution.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

export const listContributions = asyncHandler(async (req, res) => {
  const { groupId } = req.query;
  if (groupId && !mongoose.isValidObjectId(groupId)) {
    return res.status(400).json({ error: "That id is not valid" });
  }
  res.json(await Contribution.find(groupId ? { groupId: String(groupId) } : {}).sort({ date: 1 }));
});

export const createContribution = asyncHandler(async (req, res) => {
  const { groupId, id: memberId } = req.member;
  const contribution = await Contribution.create({ groupId, memberId, amount: req.body.amount });
  res.status(201).json(contribution);
});
