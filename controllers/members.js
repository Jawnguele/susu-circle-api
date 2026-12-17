import mongoose from "mongoose";
import Member from "../models/Member.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

export const listMembers = asyncHandler(async (req, res) => {
  const { groupId } = req.query;
  if (groupId && !mongoose.isValidObjectId(groupId)) {
    return res.status(400).json({ error: "That id is not valid" });
  }
  res.json(await Member.find(groupId ? { groupId: String(groupId) } : {}).sort({ createdAt: 1 }));
});

export const createMember = asyncHandler(async (req, res) => {
  const { groupId, name } = req.body;
  res.status(201).json(await Member.create({ groupId, name }));
});

export const updateMember = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!["paid", "pending"].includes(status)) {
    return res.status(400).json({ error: "Status must be paid or pending" });
  }
  req.member.status = status;
  res.json(await req.member.save());
});

export const deleteMember = asyncHandler(async (req, res) => {
  await req.member.deleteOne();
  res.status(204).end();
});
