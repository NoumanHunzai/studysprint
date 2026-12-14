import Link from "next/link";
import { notFound } from "next/navigation";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { sortForStudy } from "@/lib/leitner";
import { backLink, emptyState, textLink } from "@/app/ui";
import { StudySession } from "./study-session";

// Like the deck page: everything depends on the deck lookup, so render at
// request time. An unknown id renders the 404 page.
export const instant = false;

export default async function StudyPage({
  params,
}: PageProps<"/decks/[id]/study">) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  const cards = await listCards(deck.id);
  const deckHref = `/decks/${deck.id}`;

  return (
    // Tighter than the other pages, so the card and both answer buttons fit
    // on a phone screen without scrolling.
    <main className="mx-auto flex w-full max-w-xl flex-col gap-5 px-4 pt-5 pb-8 sm:gap-8 sm:px-6 sm:pt-14">
      <header className="flex flex-col gap-2">
        <Link href={deckHref} className={backLink}>
          ← Back to deck
        </Link>
        <h1 className="text-xl font-bold break-all sm:text-2xl">
          Study: {deck.name}
        </h1>
      </header>

      {cards.length === 0 ? (
        <div className={`${emptyState} flex flex-col items-center gap-3`}>
          <p>Add cards first</p>
          <Link href={deckHref} className={textLink}>
            Go to the deck page
          </Link>
        </div>
      ) : (
        // Only what the session shows: no box numbers reach the client.
        <StudySession
          deckHref={deckHref}
          cards={sortForStudy(cards).map(({ id, front, back }) => ({
            id,
            front,
            back,
          }))}
        />
      )}
    </main>
  );
}
