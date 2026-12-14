import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck } from "@/lib/decks";

// The whole page depends on the deck lookup, so there is no useful static
// shell: let navigation wait for the request-time render. An unknown id
// renders the 404 page (the HTTP status stays 200, as streaming has started).
export const instant = false;

export default async function DeckPage({ params }: PageProps<"/decks/[id]">) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-6 p-6">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        ← All decks
      </Link>
      <h1 className="text-3xl font-bold break-all">{deck.name}</h1>
    </main>
  );
}
