import express from "express";
import cors from "cors";
import { logger } from "./middleware/logger.js";
import { notFound, errorHandler } from "./middleware/errors.js";

const app = express();
const PORT = process.env.PORT || 4000;
app.use(cors());
app.use(express.json());
app.use(logger);

let groups = [
  { id: 1, name: "Makola Traders", amount: 200, frequency: "weekly" },
  { id: 2, name: "Osu Friends", amount: 100, frequency: "monthly" },
];
let members = [
  { id: 1, groupId: 1, name: "Ama", status: "paid" },
  { id: 2, groupId: 1, name: "Kofi", status: "pending" },
  { id: 3, groupId: 2, name: "Efua", status: "pending" },
];
let contributions = [{ id: 1, groupId: 1, memberId: 1, amount: 200, date: "2026-12-04" }];
const next = { group: 3, member: 4, contribution: 2 };

const isName = (value) => typeof value === "string" && value.trim().length > 0;
const isAmount = (value) => typeof value === "number" && Number.isFinite(value) && value > 0;

app.get("/groups", (req, res) => res.json(groups));
app.get("/groups/:id", (req, res) => {
  const group = groups.find((g) => g.id === Number(req.params.id));
  if (!group) return res.status(404).json({ error: "Group not found" });
  res.json(group);
});
app.post("/groups", (req, res) => {
  const { name, amount, frequency = "weekly" } = req.body;
  if (!isName(name)) return res.status(400).json({ error: "The group needs a name" });
  if (!isAmount(amount)) return res.status(400).json({ error: "The amount must be above 0" });
  const group = { id: next.group++, name: name.trim(), amount, frequency };
  groups.push(group);
  res.status(201).json(group);
});
app.delete("/groups/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!groups.some((g) => g.id === id)) return res.status(404).json({ error: "Group not found" });
  groups = groups.filter((g) => g.id !== id);
  members = members.filter((m) => m.groupId !== id);
  contributions = contributions.filter((c) => c.groupId !== id);
  res.status(204).end();
});

app.get("/members", (req, res) => {
  const { groupId } = req.query;
  res.json(groupId ? members.filter((m) => m.groupId === Number(groupId)) : members);
});
app.post("/members", (req, res) => {
  const { groupId, name } = req.body;
  if (!isName(name)) return res.status(400).json({ error: "The member needs a name" });
  if (!groups.some((g) => g.id === groupId)) return res.status(404).json({ error: "Group not found" });
  const member = { id: next.member++, groupId, name: name.trim(), status: "pending" };
  members.push(member);
  res.status(201).json(member);
});
app.patch("/members/:id", (req, res) => {
  const member = members.find((m) => m.id === Number(req.params.id));
  if (!member) return res.status(404).json({ error: "Member not found" });
  if (!["paid", "pending"].includes(req.body.status)) {
    return res.status(400).json({ error: "Status must be paid or pending" });
  }
  member.status = req.body.status;
  res.json(member);
});
app.delete("/members/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!members.some((m) => m.id === id)) return res.status(404).json({ error: "Member not found" });
  members = members.filter((m) => m.id !== id);
  res.status(204).end();
});

app.get("/contributions", (req, res) => {
  const { groupId } = req.query;
  res.json(groupId ? contributions.filter((c) => c.groupId === Number(groupId)) : contributions);
});
app.post("/contributions", (req, res) => {
  const { memberId, amount } = req.body;
  if (!isAmount(amount)) return res.status(400).json({ error: "The amount must be above 0" });
  const member = members.find((m) => m.id === memberId);
  if (!member) return res.status(404).json({ error: "Member not found" });
  const date = new Date().toISOString().slice(0, 10);
  const contribution = { id: next.contribution++, groupId: member.groupId, memberId, amount, date };
  contributions.push(contribution);
  res.status(201).json(contribution);
});

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => console.log(`Susu Circle API on http://localhost:${PORT}`));
