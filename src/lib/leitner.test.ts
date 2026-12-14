import { describe, expect, it } from "vitest";
import { countByBox, nextBox, sortForStudy } from "./leitner";

type TestCard = { id: string; box: number; createdAt: string };

function card(id: string, box: number, createdAt: string): TestCard {
  return { id, box, createdAt };
}

const ids = (cards: TestCard[]) => cards.map((c) => c.id);

describe("sortForStudy", () => {
  it("puts the box-1 card first given cards in boxes 3, 1, 2", () => {
    const cards = [
      card("in-3", 3, "2026-01-01T00:00:00Z"),
      card("in-1", 1, "2026-01-02T00:00:00Z"),
      card("in-2", 2, "2026-01-03T00:00:00Z"),
    ];
    const sorted = sortForStudy(cards);
    expect(sorted[0].id).toBe("in-1");
    expect(ids(sorted)).toEqual(["in-1", "in-2", "in-3"]);
  });

  it("orders by box ascending, with box 5 last", () => {
    const cards = [
      card("in-5", 5, "2026-01-01T00:00:00Z"),
      card("in-4", 4, "2026-01-02T00:00:00Z"),
      card("in-1", 1, "2026-01-03T00:00:00Z"),
    ];
    expect(ids(sortForStudy(cards))).toEqual(["in-1", "in-4", "in-5"]);
  });

  it("breaks ties within a box by oldest first", () => {
    const cards = [
      card("newest", 2, "2026-03-01T00:00:00Z"),
      card("oldest", 2, "2026-01-01T00:00:00Z"),
      card("middle", 2, "2026-02-01T00:00:00Z"),
    ];
    expect(ids(sortForStudy(cards))).toEqual(["oldest", "middle", "newest"]);
  });

  it("compares creation times as instants, not as text", () => {
    const cards = [
      card("later", 1, "2026-01-01T10:00:00+00:00"),
      card("earlier", 1, "2026-01-01T11:00:00+02:00"), // 09:00 UTC
    ];
    expect(ids(sortForStudy(cards))).toEqual(["earlier", "later"]);
  });

  it("returns an empty list for an empty list", () => {
    expect(sortForStudy([])).toEqual([]);
  });

  it("returns a single card unchanged", () => {
    const only = card("only", 3, "2026-01-01T00:00:00Z");
    expect(sortForStudy([only])).toEqual([only]);
  });

  it("does not mutate the input array", () => {
    const cards = [
      card("b", 2, "2026-01-01T00:00:00Z"),
      card("a", 1, "2026-01-02T00:00:00Z"),
    ];
    const before = [...cards];
    const sorted = sortForStudy(cards);
    expect(cards).toEqual(before);
    expect(sorted).not.toBe(cards);
  });
});

describe("nextBox", () => {
  it("moves a correct card from box 2 up to box 3", () => {
    expect(nextBox(2, true)).toBe(3);
  });

  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
  ])("moves a correct card from box %i up to box %i", (box, expected) => {
    expect(nextBox(box, true)).toBe(expected);
  });

  it("keeps a correct card in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it("sends a wrong card from box 4 back to box 1", () => {
    expect(nextBox(4, false)).toBe(1);
  });

  it.each([1, 2, 3, 4, 5])("sends a wrong card from box %i to box 1", (box) => {
    expect(nextBox(box, false)).toBe(1);
  });
});

describe("countByBox", () => {
  it("returns all five boxes at 0 for an empty list", () => {
    expect(countByBox([])).toEqual({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 });
  });

  it("counts cards in boxes 1, 1, 3, 5", () => {
    const cards = [{ box: 1 }, { box: 1 }, { box: 3 }, { box: 5 }];
    expect(countByBox(cards)).toEqual({ 1: 2, 2: 0, 3: 1, 4: 0, 5: 1 });
  });

  it("always returns all five boxes, even when every card is in one box", () => {
    const counts = countByBox([{ box: 4 }, { box: 4 }]);
    expect(Object.keys(counts)).toEqual(["1", "2", "3", "4", "5"]);
    expect(counts).toEqual({ 1: 0, 2: 0, 3: 0, 4: 2, 5: 0 });
  });

  it("ignores boxes outside 1 to 5 rather than adding extra keys", () => {
    const counts = countByBox([{ box: 0 }, { box: 6 }, { box: 2 }]);
    expect(counts).toEqual({ 1: 0, 2: 1, 3: 0, 4: 0, 5: 0 });
  });
});
