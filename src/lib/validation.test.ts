import { describe, expect, it } from "vitest";
import { validateCard, validateDeck } from "./validation";

describe("validateCard", () => {
  it("rejects an empty front with exactly 'Front is required'", () => {
    expect(validateCard({ front: "", back: "Answer" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects an empty back with exactly 'Back is required'", () => {
    expect(validateCard({ front: "Question", back: "" })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("reports both messages together, keyed by field, when both are empty", () => {
    expect(validateCard({ front: "", back: "" })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("counts whitespace-only front and back as empty", () => {
    expect(validateCard({ front: "   ", back: "\t\n " })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("rejects a 201-character front with exactly 'Front must be 200 characters or fewer'", () => {
    expect(validateCard({ front: "a".repeat(201), back: "Answer" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("rejects a 201-character back with exactly 'Back must be 200 characters or fewer'", () => {
    expect(validateCard({ front: "Question", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  it("accepts exactly 200 characters in each field", () => {
    const front = "a".repeat(200);
    const back = "b".repeat(200);
    expect(validateCard({ front, back })).toEqual({
      ok: true,
      values: { front, back },
    });
  });

  it("counts characters, not UTF-16 units, so 200 emoji are accepted", () => {
    const front = "🙂".repeat(200);
    expect(validateCard({ front, back: "Answer" })).toEqual({
      ok: true,
      values: { front, back: "Answer" },
    });
  });

  it("returns valid values trimmed", () => {
    expect(validateCard({ front: "  Capital of France?  ", back: " Paris\n" })).toEqual({
      ok: true,
      values: { front: "Capital of France?", back: "Paris" },
    });
  });

  it("measures length after trimming", () => {
    const front = "a".repeat(200);
    const back = "b".repeat(200);
    expect(validateCard({ front: `  ${front}  `, back: `\t${back}\n` })).toEqual({
      ok: true,
      values: { front, back },
    });
  });
});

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
