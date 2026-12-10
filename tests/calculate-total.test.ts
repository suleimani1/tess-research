import { describe, expect, it } from "vitest";
import { calculateTotal } from "../src/calculate-total";

describe("calculateTotal", () => {
    it("calculates the total price", () => {
        expect(calculateTotal(100, 3)).toBe(300);
    });

    it("calculates another total price", () => {
        expect(calculateTotal(50, 2)).toBe(100);
    });
});
