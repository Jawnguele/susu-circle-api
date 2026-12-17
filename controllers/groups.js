import { db } from "../data/db.js";

export function listGroups(req, res) {
  res.json(db.groups);
}

export function getGroup(req, res) {
  res.json(req.group);
}

export function createGroup(req, res) {
  const { name, amount, frequency = "weekly" } = req.body;
  const group = {
    id: db.nextId.group++,
    name: name.trim(),
    amount,
    frequency,
    ownerId: req.user.id,
  };
  db.groups.push(group);
  res.status(201).json(group);
}

export function updateGroup(req, res) {
  const { name, amount, frequency } = req.body;
  Object.assign(req.group, {
    name: name.trim(),
    amount,
    frequency: frequency ?? req.group.frequency,
  });
  res.json(req.group);
}

export function deleteGroup(req, res) {
  const { id } = req.group;
  db.groups = db.groups.filter((g) => g.id !== id);
  db.members = db.members.filter((m) => m.groupId !== id);
  db.contributions = db.contributions.filter((c) => c.groupId !== id);
  res.status(204).end();
}
