import mongoose from "mongoose";

const STATES = ["disconnected", "connected", "connecting", "disconnecting"];

export function health(req, res) {
  const state = mongoose.connection.readyState;
  res.status(state === 1 ? 200 : 503).json({
    status: state === 1 ? "ok" : "unavailable",
    database: STATES[state] ?? "unknown",
    uptimeSeconds: Math.round(process.uptime()),
  });
}
