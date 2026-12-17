import { isDbConnected } from "../utils/dbState.js";

// Answers at once when the database is away, instead of leaving the user waiting.
export function requireDb(req, res, next) {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "We cannot reach the database. Please try again soon." });
  }
  next();
}
