import { beforeEach, describe, expect, it } from "vitest";
import { api, as, getToken, UNKNOWN_ID } from "./helpers.js";

let auth;
let group;
let member;

beforeEach(async () => {
  auth = as(await getToken());
  group = (await api.post("/groups").set(auth).send({ name: "Osu Friends", amount: 100 })).body;
  member = (await api.post("/members").set(auth).send({ groupId: group._id, name: "Efua" })).body;
});

const pay = (body) => api.post("/contributions").set(auth).send(body);

describe("members and contributions", () => {
  it("marks a member paid, and refuses any other word", async () => {
    const path = `/members/${member._id}`;
    expect(member.status).toBe("pending");
    expect((await api.patch(path).set(auth).send({ status: "paid" })).body.status).toBe("paid");
    expect((await api.patch(path).set(auth).send({ status: "maybe" })).status).toBe(400);
  });

  it("records a contribution in the member's group", async () => {
    const res = await pay({ memberId: member._id, amount: 100 });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ groupId: group._id, memberId: member._id, amount: 100 });
  });

  it("lists and totals only this group's contributions", async () => {
    const other = (await api.post("/groups").set(auth).send({ name: "Other", amount: 5 })).body;
    const yaw = (await api.post("/members").set(auth).send({ groupId: other._id, name: "Yaw" }))
      .body;
    await pay({ memberId: member._id, amount: 100 });
    await pay({ memberId: member._id, amount: 50.5 });
    await pay({ memberId: yaw._id, amount: 5 });

    const list = await api.get(`/contributions?groupId=${group._id}`);
    const total = await api.get(`/groups/${group._id}/total`);

    expect(list.body).toHaveLength(2);
    expect(total.body).toEqual({ total: 150.5, count: 2 });
  });

  it("refuses 0, a minus amount and a word", async () => {
    for (const amount of [0, -5, "100"]) {
      expect((await pay({ memberId: member._id, amount })).status).toBe(400);
    }
  });

  it("answers 404 when the member does not exist", async () => {
    expect((await pay({ memberId: UNKNOWN_ID, amount: 10 })).status).toBe(404);
  });

  it("needs a login", async () => {
    const res = await api.post("/contributions").send({ memberId: member._id, amount: 10 });
    expect(res.status).toBe(401);
  });
});
