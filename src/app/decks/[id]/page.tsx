import Link from "next/link";
import { notFound } from "next/navigation";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { AddCardForm } from "./add-card-form";

// The whole page depends on the deck lookup, so there is no useful static
// shell: let navigation wait for the request-time render. An unknown id
// renders the 404 page (the HTTP status stays 200, as streaming has started).
export const instant = false;

export default async function DeckPage({ params }: PageProps<"/decks/[id]">) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  const cards = await listCards(deck.id);

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-6 p-6">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        ← All decks
      </Link>
      <h1 className="text-3xl font-bold break-all">{deck.name}</h1>

      {cards.length === 0 ? (
        <button
          type="button"
          disabled
          title="Add cards first"
          className="self-start rounded bg-blue-600 px-4 py-2 font-medium text-white opacity-50"
        >
          Study
        </button>
      ) : (
        <Link
          href={`/decks/${deck.id}/study`}
          className="self-start rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          Study
        </Link>
      )}

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Add a card</h2>
        <AddCardForm deckId={deck.id} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Cards</h2>
        {cards.length === 0 ? (
          <p className="text-gray-500">No cards yet</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {cards.map((card) => (
              <li
                key={card.id}
                className="flex items-start justify-between gap-4 rounded border border-gray-300 px-4 py-3"
              >
                <div className="flex min-w-0 flex-col gap-1">
                  <span className="font-medium break-words">{card.front}</span>
                  <span className="text-gray-600 break-words">{card.back}</span>
                </div>
                <span className="shrink-0 text-sm text-gray-500">
                  Box {card.box}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
