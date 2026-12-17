import Group from "../models/Group.js";
import Member from "../models/Member.js";
import Contribution from "../models/Contribution.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { sumContributions } from "../utils/sumContributions.js";

export const listGroups = asyncHandler(async (req, res) => {
  res.json(await Group.find().sort({ createdAt: 1 }));
});

export function getGroup(req, res) {
  res.json(req.group);
}

export const getGroupTotal = asyncHandler(async (req, res) => {
  const contributions = await Contribution.find({ groupId: req.group.id });
  res.json({ total: sumContributions(contributions), count: contributions.length });
});

export const createGroup = asyncHandler(async (req, res) => {
  const { name, amount, frequency } = req.body;
  const group = await Group.create({ name, amount, frequency, ownerId: req.user.id });
  res.status(201).json(group);
});

export const updateGroup = asyncHandler(async (req, res) => {
  const { name, amount, frequency } = req.body;
  req.group.set({ name, amount, frequency: frequency ?? req.group.frequency });
  res.json(await req.group.save());
});

// Children first, so a failure half way never leaves members without a group.
export const deleteGroup = asyncHandler(async (req, res) => {
  const groupId = req.group.id;
  await Contribution.deleteMany({ groupId });
  await Member.deleteMany({ groupId });
  await req.group.deleteOne();
  res.status(204).end();
});
