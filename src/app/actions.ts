"use server";

import { revalidatePath } from "next/cache";
import { insertDeck } from "@/lib/decks";
import { validateDeck } from "@/lib/validation";

export type CreateDeckState = { name: string; error?: string };

export async function createDeck(
  _previous: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const raw = formData.get("name");
  const name = typeof raw === "string" ? raw : "";

  const result = validateDeck({ name });
  if (!result.ok) {
    // Send the typed value back so it stays in the form.
    return { name, error: result.errors.name };
  }

  await insertDeck(result.values.name);
  revalidatePath("/");
  return { name: "" };
}
