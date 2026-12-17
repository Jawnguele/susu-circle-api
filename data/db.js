export const db = {
  groups: [
    { id: 1, name: "Makola Traders", amount: 200, frequency: "weekly", ownerId: null },
    { id: 2, name: "Osu Friends", amount: 100, frequency: "monthly", ownerId: null },
  ],
  members: [
    { id: 1, groupId: 1, name: "Ama", status: "paid" },
    { id: 2, groupId: 1, name: "Kofi", status: "pending" },
    { id: 3, groupId: 2, name: "Efua", status: "pending" },
  ],
  contributions: [{ id: 1, groupId: 1, memberId: 1, amount: 200, date: "2026-12-04" }],
  users: [],
  nextUserId: 1,
  nextId: { group: 3, member: 4, contribution: 2 },
};
