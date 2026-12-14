"use server";

import { revalidatePath } from "next/cache";
import { insertCard } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { validateCard, type CardInput } from "@/lib/validation";

export type CreateCardState = CardInput & {
  errors?: Partial<Record<keyof CardInput, string>>;
};

function field(formData: FormData, name: string): string {
  const raw = formData.get(name);
  return typeof raw === "string" ? raw : "";
}

// Validation runs here, on the server, so a request that bypasses the form
// gets the same messages and saves nothing.
export async function createCard(
  _previous: CreateCardState,
  formData: FormData,
): Promise<CreateCardState> {
  const deckId = field(formData, "deckId");
  const front = field(formData, "front");
  const back = field(formData, "back");

  const result = validateCard({ front, back });
  if (!result.ok) {
    // Send the typed values back so they stay in the form.
    return { front, back, errors: result.errors };
  }

  // An unknown or malformed deck id saves nothing.
  const deck = await getDeck(deckId);
  if (!deck) return { front, back };

  await insertCard(deck.id, result.values.front, result.values.back);
  revalidatePath(`/decks/${deck.id}`);
  revalidatePath("/"); // the card count on Home
  return { front: "", back: "" };
}
