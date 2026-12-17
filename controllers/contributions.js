import { db } from "../data/db.js";

export function listContributions(req, res) {
  const { groupId } = req.query;
  const all = db.contributions;
  res.json(groupId ? all.filter((c) => c.groupId === Number(groupId)) : all);
}

export function createContribution(req, res) {
  const contribution = {
    id: db.nextId.contribution++,
    groupId: req.member.groupId,
    memberId: req.member.id,
    amount: req.body.amount,
    date: new Date().toISOString().slice(0, 10),
  };
  db.contributions.push(contribution);
  res.status(201).json(contribution);
}
