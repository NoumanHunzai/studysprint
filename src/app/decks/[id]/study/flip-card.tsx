type Props = { front: string; back: string; revealed: boolean };

/**
 * A two-sided index card that turns over when `revealed` becomes true.
 *
 * Both faces share one grid cell, so the card is as tall as its longer face
 * and does not change size when it turns. The face turned away is `inert`
 * and hidden from assistive tech, so the back is not readable until shown.
 * With reduced motion requested, the face changes without the turn.
 *
 * Render it with `key={card.id}`: each new card then starts front-up with no
 * animation, so the next card's back never shows while turning back.
 */
export function FlipCard({ front, back, revealed }: Props) {
  return (
    <div className="[perspective:1600px]">
      <div
        className={`grid transition-transform duration-500 ease-out [transform-style:preserve-3d] motion-reduce:transition-none ${
          revealed ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <Face text={front} hidden={revealed} tone="front" />
        <Face text={back} hidden={!revealed} tone="back" />
      </div>
    </div>
  );
}

type FaceProps = { text: string; hidden: boolean; tone: "front" | "back" };

function Face({ text, hidden, tone }: FaceProps) {
  return (
    <div
      aria-hidden={hidden ? true : undefined}
      inert={hidden}
      className={`index-card col-start-1 row-start-1 min-h-64 rounded-2xl border-2 border-line px-5 pb-6 shadow-[0_1px_0_var(--color-line),0_12px_24px_-16px_rgb(31_36_48/0.35)] [backface-visibility:hidden] sm:min-h-80 sm:px-8 ${
        tone === "back" ? "[transform:rotateY(180deg)]" : ""
      }`}
    >
      {/* leading-8 (2rem) matches the ruled lines in .index-card. */}
      <p
        className={`font-serif text-lg leading-8 break-words sm:text-xl sm:leading-8 ${
          tone === "front" ? "font-semibold" : ""
        }`}
      >
        {text}
      </p>
    </div>
  );
}
