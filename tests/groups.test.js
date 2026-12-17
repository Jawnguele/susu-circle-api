import { describe, expect, it } from "vitest";
import Member from "../models/Member.js";
import { api, as, getToken, UNKNOWN_ID } from "./helpers.js";

const circle = { name: "Makola Traders", amount: 200 };

async function makeGroup(token) {
  const res = await api.post("/groups").set(as(token)).send(circle);
  return res.body;
}

describe("groups", () => {
  it("lets anyone see the list", async () => {
    await makeGroup(await getToken());
    const res = await api.get("/groups");
    expect(res.status).toBe(200);
    expect(res.body.map((g) => g.name)).toEqual([circle.name]);
  });

  it("creates a group, weekly unless told otherwise", async () => {
    const res = await api
      .post("/groups")
      .set(as(await getToken()))
      .send(circle);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ ...circle, frequency: "weekly" });
  });

  it("needs a login to create a group", async () => {
    const res = await api.post("/groups").send(circle);
    expect(res.status).toBe(401);
  });

  it.each([
    ["no name", { amount: 200 }],
    ["a blank name", { name: "  ", amount: 200 }],
    ["an amount of 0", { name: "Zero", amount: 0 }],
    ["a frequency we do not have", { ...circle, frequency: "daily" }],
  ])("answers 400 for %s", async (_label, body) => {
    const res = await api
      .post("/groups")
      .set(as(await getToken()))
      .send(body);
    expect(res.status).toBe(400);
    expect(res.body.error).toBeTruthy();
  });

  it("lets only the owner change or delete it", async () => {
    const group = await makeGroup(await getToken());
    const kofi = as(await getToken("kofi@example.com"));
    const change = await api.patch(`/groups/${group._id}`).set(kofi).send(circle);
    const remove = await api.delete(`/groups/${group._id}`).set(kofi);
    expect(change.status).toBe(403);
    expect(remove.status).toBe(403);
  });

  it("answers 404 for a missing group and 400 for a broken id", async () => {
    expect((await api.get(`/groups/${UNKNOWN_ID}`)).status).toBe(404);
    expect((await api.get("/groups/not-an-id")).status).toBe(400);
  });

  it("removes the members when the owner deletes the group", async () => {
    const token = await getToken();
    const group = await makeGroup(token);
    await api.post("/members").set(as(token)).send({ groupId: group._id, name: "Esi" });

    const res = await api.delete(`/groups/${group._id}`).set(as(token));

    expect(res.status).toBe(204);
    expect(await Member.countDocuments()).toBe(0);
  });
});
