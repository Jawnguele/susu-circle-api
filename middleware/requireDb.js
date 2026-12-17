import mongoose from "mongoose";

const CONNECTED = 1;

// Answers at once when the database is away, instead of leaving the user waiting.
export function requireDb(req, res, next) {
  if (mongoose.connection.readyState !== CONNECTED) {
    return res.status(503).json({ error: "We cannot reach the database. Please try again soon." });
  }
  next();
}
