import request from "supertest";
import { app } from "../app.js";

export const api = request(app);
export const UNKNOWN_ID = "0123456789abcdef01234567"; // the right shape, but nobody has it
export const PASSWORD = "a-test-password";

export async function getToken(email = "ama@example.com") {
  await api.post("/auth/register").send({ email, password: PASSWORD });
  const res = await api.post("/auth/login").send({ email, password: PASSWORD });
  return res.body.token;
}

export const as = (token) => ({ Authorization: `Bearer ${token}` });
