import mongoose from "mongoose";
import Group from "../models/Group.js";
import Member from "../models/Member.js";
import { asyncHandler } from "./asyncHandler.js";

export const validateMember = asyncHandler(async (req, res, next) => {
  const { name, groupId } = req.body;
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "The member needs a name" });
  }
  if (!mongoose.isValidObjectId(groupId)) {
    return res.status(400).json({ error: "That id is not valid" });
  }
  if (!(await Group.exists({ _id: groupId }))) {
    return res.status(404).json({ error: "Group not found" });
  }
  next();
});

export const findMember = asyncHandler(async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "That id is not valid" });
  }
  const member = await Member.findById(req.params.id);
  if (!member) return res.status(404).json({ error: "Member not found" });
  req.member = member;
  next();
});
