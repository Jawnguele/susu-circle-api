import mongoose from "mongoose";

export const INVALID_ID = "That id is not valid";

// Runs before anything that looks up /:id, so a broken id never reaches the database.
export function checkId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: INVALID_ID });
  }
  next();
}
