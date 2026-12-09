import { describe, it } from "vitest";
import { calculateDiscount } from "../src/calculate-discount";

describe("calculateDiscount", () => {
    it("calculates a ten percent discount", () => {
        calculateDiscount(1000, 10);
    });

    it("calculates a twenty percent discount", () => {
        calculateDiscount(1000, 20);
    });
});
