import js from "@eslint/js";
import tseslint from "typescript-eslint";
import vitest from "@vitest/eslint-plugin";

export default [
  {
    ignores: [
      "node_modules/**",
      "reports/**",
      ".stryker-tmp/**",
      "dist/**",
    ],
  },

  js.configs.recommended,

  ...tseslint.configs.recommended,

  {
    ...vitest.configs.recommended,
    files: ["tests/**/*.test.ts"],

    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/expect-expect": "error",
    },
  },
];