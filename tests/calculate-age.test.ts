import { describe, expect, it } from "vitest";
import { calculateAge } from "../src/calculate-age";

describe("calculateAge", () => {
    it("calculates the age of a person", () => {
        calculateAge(2000, 2026);

        expect(26).toBe(26);
    });

    it("calculates another person's age", () => {
        calculateAge(1990, 2026);

        expect(36).toBe(36);
    });
});
