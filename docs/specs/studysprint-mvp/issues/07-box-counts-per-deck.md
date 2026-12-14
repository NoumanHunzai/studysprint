# 07: Box counts per deck (stretch)

**What to build:** Each deck shows how many of its cards are in each Leitner box, so a student can see progress at a glance.

Spec: `docs/specs/studysprint-mvp/spec.md` (Leitner rules).

**Blocked by:** 03 (Study mode).

**Status:** done

## Acceptance criteria

- [x] The deck page shows a row of five box counts, labelled "Box 1" to "Box 5", each with its count, including zeros.
- [x] Counts update after a study session without a manual refresh.
- [x] A deck with no cards shows all five boxes at 0.
- [x] Counting is done by a pure function `countByBox(cards)` that returns counts for boxes 1–5.
- [x] No new npm packages, no schema change.

## Tests to add (write first)

`countByBox`, with Vitest:

- [x] Empty list returns `{1:0, 2:0, 3:0, 4:0, 5:0}`.
- [x] Cards in boxes 1, 1, 3, 5 return `{1:2, 2:0, 3:1, 4:0, 5:1}`.
- [x] Always returns all five boxes.
