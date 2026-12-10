import { describe, expect, it } from "vitest";
import { calculateAge } from "../src/calculate-age";

describe("calculateAge", () => {
    it("calculates the age of a person", () => {
        expect(calculateAge(2000, 2026)).toBe(26);
    });

    it("calculates another person's age", () => {
        expect(calculateAge(1990, 2026)).toBe(36);
    });
});
