"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { deleteDeckById } from "@/lib/decks";
import { parseDeckId } from "@/lib/ids";

/**
 * Deletes a deck and all its cards, then sends the student back to Home.
 * The form always sends a valid id, so a malformed one means a forged
 * request: throw before touching the database.
 */
export async function deleteDeck(formData: FormData): Promise<void> {
  const deckId = parseDeckId(formData.get("deckId"));
  if (!deckId) throw new Error("Invalid deck id");

  await deleteDeckById(deckId);
  revalidatePath("/");
  revalidatePath(`/decks/${deckId}`);
  redirect("/");
}
