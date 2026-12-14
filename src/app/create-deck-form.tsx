"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "./actions";

const initialState: CreateDeckState = { name: "" };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-2">
      <label htmlFor="deck-name" className="text-sm font-medium">
        New deck name
      </label>
      <div className="flex gap-2">
        <input
          id="deck-name"
          name="name"
          type="text"
          defaultValue={state.name}
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          className="flex-1 rounded border border-gray-300 px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {state.error && (
        <p id="deck-name-error" role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}
    </form>
  );
}
