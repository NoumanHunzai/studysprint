import Link from "next/link";
import { Suspense } from "react";
import { listDecks } from "@/lib/decks";
import { CreateDeckForm } from "./create-deck-form";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 p-6">
      <h1 className="text-3xl font-bold">StudySprint</h1>
      <CreateDeckForm />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Decks</h2>
        {/* The deck list is read from the database on every request. */}
        <Suspense fallback={<p className="text-gray-500">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}

async function DeckList() {
  const decks = await listDecks();

  if (decks.length === 0) {
    return <p className="text-gray-500">No decks yet</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="flex items-center justify-between gap-4 rounded border border-gray-300 px-4 py-3 hover:bg-gray-500/10"
          >
            <span className="font-medium break-all">{deck.name}</span>
            <span className="shrink-0 text-sm text-gray-500">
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
