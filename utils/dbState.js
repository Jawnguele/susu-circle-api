import mongoose from "mongoose";

// The names Mongoose gives its connection numbers, in order.
const STATES = ["disconnected", "connected", "connecting", "disconnecting"];

export const dbState = () => STATES[mongoose.connection.readyState] ?? "unknown";
export const isDbConnected = () => dbState() === "connected";
