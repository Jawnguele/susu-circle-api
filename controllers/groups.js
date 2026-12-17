import { db } from "../data/db.js";

export function listGroups(req, res) {
  res.json(db.groups);
}

export function getGroup(req, res) {
  res.json(req.group);
}

export function createGroup(req, res) {
  const { name, amount, frequency = "weekly" } = req.body;
  const group = { id: db.nextId.group++, name: name.trim(), amount, frequency };
  db.groups.push(group);
  res.status(201).json(group);
}

export function deleteGroup(req, res) {
  const { id } = req.group;
  db.groups = db.groups.filter((g) => g.id !== id);
  db.members = db.members.filter((m) => m.groupId !== id);
  db.contributions = db.contributions.filter((c) => c.groupId !== id);
  res.status(204).end();
}
