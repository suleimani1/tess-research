import { describe, expect, it } from "vitest";
import { hasPassed } from "../src/has-passed";

describe("hasPassed", () => {
    it("passes a student with 75 marks", () => {
        expect(hasPassed(75)).toBe(true);
    });

    it("fails a student with 30 marks", () => {
        expect(hasPassed(30)).toBe(false);
    });

    it("fails a student immediately below the boundary", () => {
        expect(hasPassed(49)).toBe(false);
    });

    it("passes a student at the exact boundary", () => {
        expect(hasPassed(50)).toBe(true);
    });

    it("passes a student immediately above the boundary", () => {
        expect(hasPassed(51)).toBe(true);
    });
});
