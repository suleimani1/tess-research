import { describe, expect, it } from "vitest";
import { hasPassed } from "../src/has-passed";

describe("hasPassed", () => {
    it("passes a student with 75 marks", () => {
        expect(hasPassed(75)).toBe(true);
    });

    it("fails a student with 30 marks", () => {
        expect(hasPassed(30)).toBe(false);
    });
});
