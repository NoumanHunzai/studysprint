import { BOXES, countByBox } from "@/lib/leitner";
import { boxCountTile } from "@/app/ui";

/** A row of five tiles: how many of the deck's cards are in each box. */
export function BoxCounts({ cards }: { cards: readonly { box: number }[] }) {
  const counts = countByBox(cards);

  return (
    <ol aria-label="Cards per box" className="grid grid-cols-5 gap-2">
      {BOXES.map((box) => (
        <li key={box} className={boxCountTile}>
          <span className="text-xs text-ink-muted sm:text-sm">Box {box}</span>
          <span className="text-xl font-bold tabular-nums sm:text-2xl">
            {counts[box]}
          </span>
        </li>
      ))}
    </ol>
  );
}
