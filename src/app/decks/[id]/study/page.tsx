import Link from "next/link";
import { notFound } from "next/navigation";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { sortForStudy } from "@/lib/leitner";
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
    <main className="mx-auto flex w-full max-w-xl flex-col gap-6 p-6">
      <Link href={deckHref} className="text-sm text-blue-600 hover:underline">
        ← Back to deck
      </Link>
      <h1 className="text-3xl font-bold break-all">Study: {deck.name}</h1>

      {cards.length === 0 ? (
        <div className="flex flex-col gap-2">
          <p className="text-gray-500">Add cards first</p>
          <Link href={deckHref} className="text-blue-600 hover:underline">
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
