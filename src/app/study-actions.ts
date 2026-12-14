"use server";

import { revalidatePath } from "next/cache";
import { getCardBox, updateCardBox } from "@/lib/cards";
import { isUuid } from "@/lib/decks";
import { nextBox } from "@/lib/leitner";

/**
 * Records one study answer. The client sends only the card id and whether it
 * was correct; the current box is read from the database, so a client can
 * never choose a box number.
 */
export async function answerCard(
  cardId: unknown,
  correct: unknown,
): Promise<void> {
  // Server Action arguments come from the network: check their types.
  // Throw rather than return, so the client never counts an unsaved answer.
  if (typeof cardId !== "string" || !isUuid(cardId)) {
    throw new Error("Invalid card id");
  }
  if (typeof correct !== "boolean") throw new Error("Invalid answer");

  const card = await getCardBox(cardId);
  if (!card) throw new Error("Card not found");

  await updateCardBox(cardId, nextBox(card.box, correct));
  revalidatePath(`/decks/${card.deckId}`);
  // Refreshes the study page's props for "Study again". The running session
  // keeps its own order, fixed when it started.
  revalidatePath(`/decks/${card.deckId}/study`);
}
