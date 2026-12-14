import "server-only";
import { connection } from "next/server";
import { getSupabase } from "./supabase";

export type Card = {
  id: string;
  front: string;
  back: string;
  box: number;
  createdAt: string;
};

/** A deck's cards, oldest first. */
export async function listCards(deckId: string): Promise<Card[]> {
  await connection(); // read at request time, never during the build

  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, front, back, box, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Could not load cards: ${error.message}`);

  return data.map((row) => ({
    id: row.id,
    front: row.front,
    back: row.back,
    box: row.box,
    createdAt: row.created_at,
  }));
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

/** A card's saved box and deck, or null when it does not exist. */
export async function getCardBox(
  id: string,
): Promise<{ box: number; deckId: string } | null> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("box, deck_id")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Could not load card: ${error.message}`);

  return data && { box: data.box, deckId: data.deck_id };
}

export async function updateCardBox(id: string, box: number): Promise<void> {
  const { error } = await getSupabase()
    .from("cards")
    .update({ box })
    .eq("id", id);
  if (error) throw new Error(`Could not save card: ${error.message}`);
}
