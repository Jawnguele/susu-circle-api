import mongoose from "mongoose";
import Group from "../models/Group.js";
import { asyncHandler } from "./asyncHandler.js";

export function validateGroup(req, res, next) {
  const { name, amount } = req.body;
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "The group needs a name" });
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    return res.status(400).json({ error: "The amount must be above 0" });
  }
  next();
}

// Looks the group up once and leaves it on req.group for the controller.
export const findGroup = asyncHandler(async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "That id is not valid" });
  }
  const group = await Group.findById(req.params.id);
  if (!group) return res.status(404).json({ error: "Group not found" });
  req.group = group;
  next();
});
