import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    globals: false,
    pool: "threads",
    maxWorkers: 1,
    reporters: ["verbose"],

    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      reportsDirectory: "./reports/coverage",
      reporter: [
        "text",
        "html",
        "json",
        "json-summary",
        "lcov",
      ],
      clean: true,
    },
  },
});