import mongoose from "mongoose";
import Group from "../models/Group.js";
import Member from "../models/Member.js";
import { INVALID_ID } from "./checkId.js";
import { isBlank } from "../utils/checks.js";
import { asyncHandler } from "./asyncHandler.js";

export const validateMember = asyncHandler(async (req, res, next) => {
  const { name, groupId } = req.body;
  if (isBlank(name)) {
    return res.status(400).json({ error: "The member needs a name" });
  }
  if (!mongoose.isValidObjectId(groupId)) {
    return res.status(400).json({ error: INVALID_ID });
  }
  if (!(await Group.exists({ _id: groupId }))) {
    return res.status(404).json({ error: "Group not found" });
  }
  next();
});

export const findMember = asyncHandler(async (req, res, next) => {
  const member = await Member.findById(req.params.id);
  if (!member) return res.status(404).json({ error: "Member not found" });
  req.member = member;
  next();
});
