import { describe, expect, it } from "vitest";
import { parseDeckId } from "./ids";

const VALID_ID = "3f2b8c1e-9a4d-4e6f-8b2a-1c5d7e9f0a3b";

describe("parseDeckId", () => {
  it("returns a well-formed uuid unchanged", () => {
    expect(parseDeckId(VALID_ID)).toBe(VALID_ID);
  });

  it.each([
    ["an empty string", ""],
    ["plain text", "not-a-deck"],
    ["a uuid missing its last character", VALID_ID.slice(0, -1)],
    ["a uuid with extra text after it", `${VALID_ID}; drop table decks`],
    ["a uuid with surrounding spaces", ` ${VALID_ID} `],
  ])("rejects %s", (_label, value) => {
    expect(parseDeckId(value)).toBeNull();
  });

  it("rejects a missing field", () => {
    expect(parseDeckId(null)).toBeNull();
  });

  it("rejects a file upload, even one named like a uuid", () => {
    expect(parseDeckId(new File(["x"], VALID_ID))).toBeNull();
  });
});
