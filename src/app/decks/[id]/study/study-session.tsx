"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { answerCard } from "@/app/study-actions";
import { primaryButton, secondaryButton, textLink } from "@/app/ui";
import { FlipCard } from "./flip-card";

export type StudyCard = { id: string; front: string; back: string };

type Props = { cards: StudyCard[]; deckHref: string };

const bigButton = "min-h-14 w-full text-lg";

export function StudySession({ cards, deckHref }: Props) {
  // The queue is fixed when the session starts. Each answer revalidates this
  // page, so `cards` may change mid-session; only "Study again" picks it up.
  const [queue, setQueue] = useState(cards);
  const [position, setPosition] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [saving, startSaving] = useTransition();

  function answer(correct: boolean) {
    const card = queue[position];
    startSaving(async () => {
      await answerCard(card.id, correct); // saved before moving on
      if (correct) setCorrectCount((n) => n + 1);
      else setWrongCount((n) => n + 1);
      setRevealed(false);
      setPosition((p) => p + 1);
    });
  }

  function studyAgain() {
    // `cards` holds the server's fresh order, from the updated boxes.
    setQueue(cards);
    setPosition(0);
    setRevealed(false);
    setCorrectCount(0);
    setWrongCount(0);
  }

  if (position >= queue.length) {
    return (
      <section className="index-card flex flex-col gap-6 rounded-2xl border-2 border-line px-5 pb-6 sm:px-8">
        <p className="font-serif text-2xl leading-8 font-semibold">
          {correctCount} correct, {wrongCount} wrong
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <button
            type="button"
            onClick={studyAgain}
            className={primaryButton}
          >
            Study again
          </button>
          <Link href={deckHref} className={`${textLink} self-center`}>
            Back to deck
          </Link>
        </div>
      </section>
    );
  }

  const card = queue[position];

  return (
    <section className="flex flex-col gap-4">
      <p className="text-sm text-ink-muted" aria-live="polite">
        Card {position + 1} of {queue.length}
      </p>

      {/* Keyed by card, so each new card starts front-up without turning. */}
      <FlipCard
        key={card.id}
        front={card.front}
        back={card.back}
        revealed={revealed}
      />

      {revealed ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(true)}
            className={`${primaryButton} ${bigButton}`}
          >
            <CheckIcon />
            Got it
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(false)}
            className={`${secondaryButton} ${bigButton}`}
          >
            <RetryIcon />
            Missed it
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className={`${primaryButton} ${bigButton}`}
        >
          Show answer
        </button>
      )}
    </section>
  );
}

const iconProps = {
  "aria-hidden": true,
  width: 20,
  height: 20,
  viewBox: "0 0 20 20",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** A tick: the card moves up a box. */
function CheckIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

/** A loop back: the card returns to box 1. */
function RetryIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 4v4.5h4.5" />
      <path d="M4.6 8.5A6.5 6.5 0 1 1 5 13.5" />
    </svg>
  );
}
