import "server-only";
import { connection } from "next/server";
import { getSupabase } from "./supabase";

export type Card = { id: string; front: string; back: string; box: number };

/** A deck's cards, oldest first. */
export async function listCards(deckId: string): Promise<Card[]> {
  await connection(); // read at request time, never during the build

  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, front, back, box")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Could not load cards: ${error.message}`);

  return data;
}

/** Saves a card in box 1 (the column default). Input must be validated. */
export async function insertCard(
  deckId: string,
  front: string,
  back: string,
): Promise<void> {
  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, front, back });
  if (error) throw new Error(`Could not create card: ${error.message}`);
}
