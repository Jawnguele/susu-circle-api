import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    setupFiles: ["./tests/setup.js"],
    // Every file shares one test database, so they take turns.
    fileParallelism: false,
  },
});
