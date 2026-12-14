import Link from "next/link";
import { notFound } from "next/navigation";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import {
  backLink,
  disabledButton,
  emptyState,
  page,
  primaryButton,
  sectionHeading,
} from "@/app/ui";
import { AddCardForm } from "./add-card-form";
import { BoxCounts } from "./box-counts";
import { DeleteDeckButton } from "./delete-deck-button";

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
    <main className={page}>
      <header className="flex flex-col gap-4">
        <Link href="/" className={backLink}>
          ← All decks
        </Link>
        <h1 className="text-3xl font-bold break-all">{deck.name}</h1>
        {cards.length === 0 ? (
          <button
            type="button"
            disabled
            title="Add cards first"
            className={`${disabledButton} sm:self-start`}
          >
            Study
          </button>
        ) : (
          <Link
            href={`/decks/${deck.id}/study`}
            className={`${primaryButton} sm:self-start`}
          >
            Study
          </Link>
        )}
      </header>

      {/* Recomputed on every render; answerCard revalidates this page. */}
      <BoxCounts cards={cards} />

      <section className="flex flex-col gap-4 rounded-xl border-2 border-line bg-card p-4 sm:p-6">
        <h2 className={sectionHeading}>Add a card</h2>
        <AddCardForm deckId={deck.id} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={sectionHeading}>Cards</h2>
        {cards.length === 0 ? (
          <p className={emptyState}>No cards yet</p>
        ) : (
          <ul className="flex flex-col divide-y-2 divide-line border-y-2 border-line">
            {cards.map((card) => (
              <li
                key={card.id}
                className="flex items-start justify-between gap-4 py-4"
              >
                <div className="flex min-w-0 flex-col gap-1 font-serif">
                  <span className="font-semibold break-words">{card.front}</span>
                  <span className="text-ink-muted break-words">{card.back}</span>
                </div>
                <span className="shrink-0 rounded-md border-2 border-line px-2 py-0.5 text-sm text-ink-muted">
                  Box {card.box}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="flex flex-col gap-4 border-t-2 border-line pt-8">
        <h2 className={sectionHeading}>Delete this deck</h2>
        <DeleteDeckButton deckId={deck.id} />
      </section>
    </main>
  );
}
