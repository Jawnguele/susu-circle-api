import "dotenv/config";
import mongoose from "mongoose";
import { afterAll, afterEach, beforeAll, vi } from "vitest";

process.env.JWT_SECRET = "only-for-tests";

beforeAll(async () => {
  const uri = process.env.MONGO_URI_TEST;
  if (!uri) throw new Error("Set MONGO_URI_TEST in .env to run the tests");
  await mongoose.connect(uri);
  // These tests delete everything. Refuse to run on any other database.
  if (!mongoose.connection.name.endsWith("-test")) {
    await mongoose.disconnect();
    throw new Error("The test database's name must end in -test");
  }
  await Promise.all(Object.values(mongoose.models).map((model) => model.init()));
  vi.spyOn(console, "log").mockImplementation(() => {});
});

afterEach(async () => {
  await Promise.all(Object.values(mongoose.connection.collections).map((c) => c.deleteMany({})));
});

afterAll(() => mongoose.disconnect());
