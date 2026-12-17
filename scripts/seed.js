// Adds one test user and one sample group. Safe to run twice.
// Usage: SEED_EMAIL=... SEED_PASSWORD=... npm run seed
import "dotenv/config";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import { connectDB } from "../data/connectDB.js";
import User from "../models/User.js";
import Group from "../models/Group.js";
import Member from "../models/Member.js";
import Contribution from "../models/Contribution.js";

const { SEED_EMAIL, SEED_PASSWORD } = process.env;
if (!SEED_EMAIL || !SEED_PASSWORD) {
  console.error("Set SEED_EMAIL and SEED_PASSWORD first");
  process.exit(1);
}

await connectDB();
const email = SEED_EMAIL.toLowerCase();
let user = await User.findOne({ email });
user ??= await User.create({ email, passwordHash: await bcrypt.hash(SEED_PASSWORD, 10) });

const name = "Makola Traders";
if (!(await Group.exists({ name, ownerId: user.id }))) {
  const group = await Group.create({ name, amount: 200, ownerId: user.id });
  const [ama] = await Member.create([
    { groupId: group.id, name: "Ama", status: "paid" },
    { groupId: group.id, name: "Kofi" },
  ]);
  await Contribution.create({ groupId: group.id, memberId: ama.id, amount: 200 });
}
console.log(`Seeded "${mongoose.connection.name}"`);
await mongoose.disconnect();
