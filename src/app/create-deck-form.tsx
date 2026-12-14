"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "./actions";
import { errorText, field, label, primaryButton } from "./ui";

const initialState: CreateDeckState = { name: "" };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-2">
      <label htmlFor="deck-name" className={label}>
        New deck name
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          type="text"
          defaultValue={state.name}
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          className={`${field} sm:flex-1`}
        />
        <button type="submit" disabled={pending} className={primaryButton}>
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {state.error && (
        <p id="deck-name-error" role="alert" className={errorText}>
          {state.error}
        </p>
      )}
    </form>
  );
}
