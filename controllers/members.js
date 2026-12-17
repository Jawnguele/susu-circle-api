import { db } from "../data/db.js";

export function listMembers(req, res) {
  const { groupId } = req.query;
  res.json(groupId ? db.members.filter((m) => m.groupId === Number(groupId)) : db.members);
}

export function createMember(req, res) {
  const { groupId, name } = req.body;
  const member = { id: db.nextId.member++, groupId, name: name.trim(), status: "pending" };
  db.members.push(member);
  res.status(201).json(member);
}

export function updateMember(req, res) {
  const { status } = req.body;
  if (!["paid", "pending"].includes(status)) {
    return res.status(400).json({ error: "Status must be paid or pending" });
  }
  req.member.status = status;
  res.json(req.member);
}

export function deleteMember(req, res) {
  db.members = db.members.filter((m) => m !== req.member);
  res.status(204).end();
}
