import { describe, expect, it } from "vitest";
import User from "../models/User.js";
import { api, as, getToken, PASSWORD } from "./helpers.js";

const ama = { email: "ama@example.com", password: PASSWORD };

describe("auth", () => {
  it("registers a user and stores a hash, not the password", async () => {
    const res = await api.post("/auth/register").send(ama);

    expect(res.status).toBe(201);
    expect(res.body.email).toBe(ama.email);
    const user = await User.findOne({ email: ama.email });
    expect(user.passwordHash).not.toContain(PASSWORD);
  });

  it("refuses an email that is already registered, whatever the capitals", async () => {
    await api.post("/auth/register").send(ama);
    const res = await api.post("/auth/register").send({ ...ama, email: "AMA@example.com" });
    expect(res.status).toBe(409);
  });

  it("gives the same answer for a wrong password and an unknown email", async () => {
    await api.post("/auth/register").send(ama);
    const wrong = await api.post("/auth/login").send({ ...ama, password: "wrong" });
    const unknown = await api.post("/auth/login").send({ ...ama, email: "nobody@example.com" });
    expect(wrong.status).toBe(401);
    expect(unknown.status).toBe(401);
    expect(wrong.body).toEqual(unknown.body);
  });

  it("refuses a database query sent in place of an email", async () => {
    await api.post("/auth/register").send(ama);
    const res = await api.post("/auth/login").send({ email: { $ne: null }, password: PASSWORD });
    expect(res.status).toBe(401);
  });

  it("says who is logged in, without the password hash", async () => {
    const res = await api.get("/auth/me").set(as(await getToken()));
    expect(res.body).toEqual({ id: expect.any(String), email: ama.email });
  });

  it("refuses a made-up token", async () => {
    const res = await api.get("/auth/me").set(as("made.up.token"));
    expect(res.status).toBe(401);
  });
});
