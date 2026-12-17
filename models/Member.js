import mongoose from "mongoose";

export const MEMBER_STATUSES = ["paid", "pending"];

const memberSchema = new mongoose.Schema(
  {
    groupId: { type: mongoose.Schema.Types.ObjectId, ref: "Group", required: true, index: true },
    name: { type: String, required: true, trim: true },
    status: { type: String, enum: MEMBER_STATUSES, default: "pending" },
  },
  { timestamps: true },
);

export default mongoose.model("Member", memberSchema);
