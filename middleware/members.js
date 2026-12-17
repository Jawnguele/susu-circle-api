import { db } from "../data/db.js";

export function validateMember(req, res, next) {
  const { name, groupId } = req.body;
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "The member needs a name" });
  }
  if (!db.groups.some((g) => g.id === groupId)) {
    return res.status(404).json({ error: "Group not found" });
  }
  next();
}

export function findMember(req, res, next) {
  const member = db.members.find((m) => m.id === Number(req.params.id));
  if (!member) return res.status(404).json({ error: "Member not found" });
  req.member = member;
  next();
}
