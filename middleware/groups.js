import { db } from "../data/db.js";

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
export function findGroup(req, res, next) {
  const group = db.groups.find((g) => g.id === Number(req.params.id));
  if (!group) return res.status(404).json({ error: "Group not found" });
  req.group = group;
  next();
}
