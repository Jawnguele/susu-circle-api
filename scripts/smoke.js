// Calls every route on a running server and checks the status code.
const base = process.env.API_URL || "http://localhost:4000";
let failed = 0;
let token = "";

async function check(label, expected, method, path, body) {
  const res = await fetch(base + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const text = await res.text();
  if (res.status !== expected) failed++;
  console.log(
    `${res.status === expected ? "ok  " : "FAIL"} ${res.status} (wanted ${expected}) ${label}`,
  );
  return text ? JSON.parse(text) : null;
}

await check("list groups", 200, "GET", "/groups");
await check("create group, logged out", 401, "POST", "/groups", { name: "Nope", amount: 5 });

const owner = { email: `owner-${Date.now()}@example.com`, password: "smoke-test-only" };
const other = { ...owner, email: `other-${Date.now()}@example.com` };
await check("register", 201, "POST", "/auth/register", owner);
await check("register same email", 409, "POST", "/auth/register", owner);
await check("register second user", 201, "POST", "/auth/register", other);
await check("wrong password", 401, "POST", "/auth/login", { ...owner, password: "x" });
const otherToken = (await check("login second user", 200, "POST", "/auth/login", other)).token;
const ownerToken = (await check("login", 200, "POST", "/auth/login", owner)).token;
token = ownerToken;

await check("group without a name", 400, "POST", "/groups", { amount: 50 });
await check("group with amount 0", 400, "POST", "/groups", { name: "Zero", amount: 0 });
const group = await check("create group", 201, "POST", "/groups", { name: "Smoke", amount: 50 });
await check("owner renames group", 200, "PATCH", `/groups/${group.id}`, {
  name: "Renamed",
  amount: 60,
});
token = otherToken;
await check("someone else renames it", 403, "PATCH", `/groups/${group.id}`, {
  name: "Mine",
  amount: 1,
});
await check("someone else deletes it", 403, "DELETE", `/groups/${group.id}`);
token = ownerToken;
await check("one group", 200, "GET", `/groups/${group.id}`);
await check("unknown group", 404, "GET", "/groups/9999");
await check("member without a name", 400, "POST", "/members", { groupId: group.id });
await check("member in unknown group", 404, "POST", "/members", { groupId: 9999, name: "Yaw" });
const member = await check("create member", 201, "POST", "/members", {
  groupId: group.id,
  name: "Yaw",
});
await check("mark paid", 200, "PATCH", `/members/${member.id}`, { status: "paid" });
await check("bad status", 400, "PATCH", `/members/${member.id}`, { status: "maybe" });
await check("unknown member", 404, "PATCH", "/members/9999", { status: "paid" });
await check("contribution of 0", 400, "POST", "/contributions", { memberId: member.id, amount: 0 });
await check("contribution, unknown member", 404, "POST", "/contributions", {
  memberId: 9999,
  amount: 5,
});
await check("create contribution", 201, "POST", "/contributions", {
  memberId: member.id,
  amount: 50,
});
const list = await check(
  "contributions by group",
  200,
  "GET",
  `/contributions?groupId=${group.id}`,
);
if (list.length !== 1) failed++;
const people = await check("members by group", 200, "GET", `/members?groupId=${group.id}`);
if (people.length !== 1) failed++;
await check("delete member", 204, "DELETE", `/members/${member.id}`);
await check("delete group", 204, "DELETE", `/groups/${group.id}`);
await check("delete it again", 404, "DELETE", `/groups/${group.id}`);

console.log(failed ? `${failed} failed` : "All routes answered as expected");
process.exit(failed ? 1 : 0);
