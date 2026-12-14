"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { answerCard } from "@/app/study-actions";

export type StudyCard = { id: string; front: string; back: string };

type Props = { cards: StudyCard[]; deckHref: string };

const button =
  "rounded px-4 py-2 font-medium text-white disabled:opacity-50";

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
      <section className="flex flex-col gap-4">
        <p className="text-xl font-semibold">
          {correctCount} correct, {wrongCount} wrong
        </p>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={studyAgain}
            className={`${button} bg-blue-600 hover:bg-blue-700`}
          >
            Study again
          </button>
          <Link href={deckHref} className="text-blue-600 hover:underline">
            Back to deck
          </Link>
        </div>
      </section>
    );
  }

  const card = queue[position];

  return (
    <section className="flex flex-col gap-4">
      <p className="text-sm text-gray-500">
        Card {position + 1} of {queue.length}
      </p>
      <div className="flex flex-col gap-3 rounded border border-gray-300 px-4 py-6">
        <p className="text-lg font-medium break-words">{card.front}</p>
        {revealed && <p className="text-gray-600 break-words">{card.back}</p>}
      </div>

      {revealed ? (
        <div className="flex gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(true)}
            className={`${button} bg-green-600 hover:bg-green-700`}
          >
            Got it
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(false)}
            className={`${button} bg-red-600 hover:bg-red-700`}
          >
            Missed it
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className={`${button} self-start bg-blue-600 hover:bg-blue-700`}
        >
          Show answer
        </button>
      )}
    </section>
  );
}
