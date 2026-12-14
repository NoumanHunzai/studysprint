import "server-only";
import { connection } from "next/server";
import { isUuid } from "./ids";
import { getSupabase } from "./supabase";

export type Deck = { id: string; name: string };
export type DeckWithCount = Deck & { cardCount: number };

/** Every deck, newest first, with its card count. */
export async function listDecks(): Promise<DeckWithCount[]> {
  await connection(); // read at request time, never during the build

  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, cards(count)")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load decks: ${error.message}`);

  return data.map((row) => ({
    id: row.id,
    name: row.name,
    cardCount: row.cards[0]?.count ?? 0,
  }));
}

/** One deck, or null when the id is malformed or unknown. */
export async function getDeck(id: string): Promise<Deck | null> {
  await connection();
  if (!isUuid(id)) return null;

  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Could not load deck: ${error.message}`);

  return data;
}

export async function insertDeck(name: string): Promise<void> {
  const { error } = await getSupabase().from("decks").insert({ name });
  if (error) throw new Error(`Could not create deck: ${error.message}`);
}

/** Deletes a deck; its cards go with it via `on delete cascade`. */
export async function deleteDeckById(id: string): Promise<void> {
  const { error } = await getSupabase().from("decks").delete().eq("id", id);
  if (error) throw new Error(`Could not delete deck: ${error.message}`);
}
