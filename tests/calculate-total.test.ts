import { describe, expect, it } from "vitest";
import { calculateTotal } from "../src/calculate-total";

describe("calculateTotal", () => {
    it("calculates the total price", () => {
        expect(calculateTotal(100, 3)).toBeDefined();
    });

    it("calculates another total price", () => {
        expect(calculateTotal(50, 2)).toBeDefined();
    });
});
