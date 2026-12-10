import { describe, expect, it } from "vitest";
import { withdraw } from "../src/withdraw";

describe("withdraw", () => {
    it("withdraws a valid amount", () => {
        expect(withdraw(1000, 200)).toBe(800);
    });

    it("allows withdrawal of the entire balance", () => {
        expect(withdraw(1000, 1000)).toBe(0);
    });

    it("rejects an amount greater than the balance", () => {
        expect(() => withdraw(1000, 1200))
            .toThrow("Insufficient balance");
    });

    it("rejects a zero withdrawal amount", () => {
        expect(() => withdraw(1000, 0)).toThrow();
    });

    it("rejects a negative withdrawal amount", () => {
        expect(() => withdraw(1000, -200)).toThrow();
    });
});
