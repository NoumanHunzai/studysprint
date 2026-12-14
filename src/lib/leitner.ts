// Pure Leitner rules: no I/O. See docs/specs/studysprint-mvp/spec.md.

export const MIN_BOX = 1;
export const MAX_BOX = 5;

/** "Got it" moves up one box (capped at 5); "Missed it" goes back to box 1. */
export function nextBox(box: number, correct: boolean): number {
  if (!correct) return MIN_BOX;
  return Math.min(box + 1, MAX_BOX);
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
