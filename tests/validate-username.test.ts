import { describe, expect, it } from "vitest";
import { validateUsername } from "../src/validate-username";

describe("validateUsername", () => {
    it("accepts a valid username", () => {
        expect(validateUsername("selemani")).toBe(true);
    });

    it("rejects a username with special characters", () => {
        expect(validateUsername("user@name")).toBe(false);
    });
});
