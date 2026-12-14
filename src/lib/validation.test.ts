import { describe, expect, it } from "vitest";
import { validateDeck } from "./validation";

describe("validateDeck", () => {
  it("rejects an empty name with 'Name is required'", () => {
    expect(validateDeck({ name: "" })).toEqual({
      ok: false,
      errors: { name: "Name is required" },
    });
  });

  it("rejects a whitespace-only name with 'Name is required'", () => {
    expect(validateDeck({ name: "   \t\n" })).toEqual({
      ok: false,
      errors: { name: "Name is required" },
    });
  });

  it("rejects 81 characters with 'Name must be 80 characters or fewer'", () => {
    expect(validateDeck({ name: "a".repeat(81) })).toEqual({
      ok: false,
      errors: { name: "Name must be 80 characters or fewer" },
    });
  });

  it("accepts exactly 80 characters", () => {
    const name = "a".repeat(80);
    expect(validateDeck({ name })).toEqual({ ok: true, values: { name } });
  });

  it("returns a valid name trimmed", () => {
    expect(validateDeck({ name: "  Biology  " })).toEqual({
      ok: true,
      values: { name: "Biology" },
    });
  });

  it("measures length after trimming", () => {
    const name = "a".repeat(80);
    expect(validateDeck({ name: `  ${name}  ` })).toEqual({
      ok: true,
      values: { name },
    });
  });
});
