import { db } from "../data/db.js";

// The amount must be above 0 and the member must exist.
export function validateContribution(req, res, next) {
  const { memberId, amount } = req.body;
  if (!Number.isFinite(amount) || amount <= 0) {
    return res.status(400).json({ error: "The amount must be above 0" });
  }
  const member = db.members.find((m) => m.id === memberId);
  if (!member) return res.status(404).json({ error: "Member not found" });
  req.member = member;
  next();
}
