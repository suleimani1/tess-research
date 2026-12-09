import { describe, expect, it } from "vitest";
import { add } from "../src/smoke";

describe("add", () => {
  it("adds two positive numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  it("adds negative numbers", () => {
    expect(add(-2, -3)).toBe(-5);
  });

  it("adds zero", () => {
    expect(add(5, 0)).toBe(5);
  });
});