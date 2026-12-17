import mongoose from "mongoose";
import { INVALID_ID } from "./checkId.js";

// Turns ?groupId=... into a database filter. No groupId means everything.
export function groupFilter(req, res, next) {
  const { groupId } = req.query;
  if (groupId && !mongoose.isValidObjectId(groupId)) {
    return res.status(400).json({ error: INVALID_ID });
  }
  req.filter = groupId ? { groupId: String(groupId) } : {};
  next();
}
