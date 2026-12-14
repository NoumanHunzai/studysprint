import Link from "next/link";
import { Suspense } from "react";
import { listDecks } from "@/lib/decks";
import { CreateDeckForm } from "./create-deck-form";
import { emptyState, page, sectionHeading } from "./ui";

export default function HomePage() {
  return (
    <main className={page}>
      <h1 className="text-3xl font-bold">StudySprint</h1>
      <CreateDeckForm />
      <section className="flex flex-col gap-4">
        <h2 className={sectionHeading}>Decks</h2>
        {/* The deck list is read from the database on every request. */}
        <Suspense fallback={<p className="text-ink-muted">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}

async function DeckList() {
  const decks = await listDecks();

  if (decks.length === 0) {
    return <p className={emptyState}>No decks yet</p>;
  }

  return (
    <ul className="flex flex-col gap-3">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="flex min-h-14 items-center justify-between gap-4 rounded-lg border-2 border-line bg-card px-4 py-3 hover:border-ink-muted"
          >
            <span className="font-bold break-all">{deck.name}</span>
            <span className="shrink-0 text-sm text-ink-muted">
              {cardCountLabel(deck.cardCount)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function cardCountLabel(count: number): string {
  return count === 1 ? "1 card" : `${count} cards`;
}
