import mongoose from "mongoose";
import Member from "../models/Member.js";
import { INVALID_ID } from "./checkId.js";
import { isPositive } from "../utils/checks.js";
import { asyncHandler } from "./asyncHandler.js";

// The amount must be above 0 and the member must exist.
export const validateContribution = asyncHandler(async (req, res, next) => {
  const { memberId, amount } = req.body;
  if (!isPositive(amount)) {
    return res.status(400).json({ error: "The amount must be above 0" });
  }
  if (!mongoose.isValidObjectId(memberId)) {
    return res.status(400).json({ error: INVALID_ID });
  }
  const member = await Member.findById(memberId);
  if (!member) return res.status(404).json({ error: "Member not found" });
  req.member = member;
  next();
});
