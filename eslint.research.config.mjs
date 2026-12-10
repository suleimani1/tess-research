import baseConfig from "./eslint.config.mjs";
import vitest from "@vitest/eslint-plugin";

const candidates = [
    "expect-expect",
    "no-standalone-expect",
    "valid-expect",
    "no-conditional-expect",
    "no-conditional-in-test",
    "prefer-strict-equal",
    "prefer-to-be",
    "prefer-to-have-length",
    "prefer-expect-assertions",
];

const additionalRules = Object.fromEntries(
    candidates
        .filter((name) => Object.hasOwn(vitest.rules, name))
        .map((name) => [`vitest/${name}`, "error"])
);

export default [
    ...baseConfig,
    {
        files: ["tests/**/*.test.ts"],
        rules: additionalRules,
    },
];
