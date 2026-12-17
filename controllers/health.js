import { dbState, isDbConnected } from "../utils/dbState.js";

export function health(req, res) {
  const ok = isDbConnected();
  res.status(ok ? 200 : 503).json({
    status: ok ? "ok" : "unavailable",
    database: dbState(),
    uptimeSeconds: Math.round(process.uptime()),
  });
}
