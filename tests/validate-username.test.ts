import { describe, expect, it } from "vitest";
import { validateUsername } from "../src/validate-username";

describe("validateUsername", () => {
    it("accepts a valid username", () => {
        expect(validateUsername("selemani")).toBe(true);
    });

    it("rejects a username with special characters", () => {
        expect(validateUsername("user@name")).toBe(false);
    });

    it("rejects an empty username", () => {
        expect(validateUsername("")).toBe(false);
    });

    it("rejects a username below the minimum length", () => {
        expect(validateUsername("ab")).toBe(false);
    });

    it("accepts the exact minimum length", () => {
        expect(validateUsername("abc")).toBe(true);
    });

    it("accepts a username above the minimum length", () => {
        expect(validateUsername("abcd")).toBe(true);
    });

    it("accepts a username below the maximum length", () => {
        expect(validateUsername("a".repeat(19))).toBe(true);
    });

    it("accepts the exact maximum length", () => {
        expect(validateUsername("a".repeat(20))).toBe(true);
    });

    it("rejects a username above the maximum length", () => {
        expect(validateUsername("a".repeat(21))).toBe(false);
    });

    it("rejects whitespace", () => {
        expect(validateUsername("user name")).toBe(false);
    });

    it("accepts numeric characters", () => {
        expect(validateUsername("12345")).toBe(true);
    });

    it("accepts underscores", () => {
        expect(validateUsername("user_name")).toBe(true);
    });

    it("accepts uppercase letters", () => {
        expect(validateUsername("USER")).toBe(true);
    });
});
