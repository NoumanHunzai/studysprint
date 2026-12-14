// Pure Leitner rules: no I/O. See docs/specs/studysprint-mvp/spec.md.

export const MIN_BOX = 1;
export const MAX_BOX = 5;

/** "Got it" moves up one box (capped at 5); "Missed it" goes back to box 1. */
export function nextBox(box: number, correct: boolean): number {
  if (!correct) return MIN_BOX;
  return Math.min(box + 1, MAX_BOX);
}

export type Box = 1 | 2 | 3 | 4 | 5;

/** Every box, in order. */
export const BOXES: readonly Box[] = [1, 2, 3, 4, 5];

/** How many cards sit in each box. Always has all five boxes. */
export type CountsByBox = Record<Box, number>;

/** Boxes outside 1–5 (which the schema forbids) are ignored. */
export function countByBox(cards: readonly { box: number }[]): CountsByBox {
  const counts = Object.fromEntries(BOXES.map((b) => [b, 0])) as CountsByBox;
  for (const { box } of cards) {
    if (box in counts) counts[box as Box] += 1;
  }
  return counts;
}

/**
 * A new array in study order: box ascending, then oldest first.
 * `createdAt` is an ISO timestamp. The input is not mutated.
 */
export function sortForStudy<T extends { box: number; createdAt: string }>(
  cards: readonly T[],
): T[] {
  return [...cards].sort(
    (a, b) => a.box - b.box || Date.parse(a.createdAt) - Date.parse(b.createdAt),
  );
}
