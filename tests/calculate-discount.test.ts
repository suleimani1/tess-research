import { describe, expect, it } from "vitest";
import { calculateDiscount } from "../src/calculate-discount";

describe("calculateDiscount", () => {
    it("calculates a ten percent discount", () => {
        expect(calculateDiscount(1000, 10)).toBe(900);
    });

    it("calculates a twenty percent discount", () => {
        expect(calculateDiscount(1000, 20)).toBe(800);
    });
});
