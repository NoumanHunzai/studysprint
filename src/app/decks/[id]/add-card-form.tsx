"use client";

import { useActionState } from "react";
import { createCard, type CreateCardState } from "@/app/card-actions";

const initialState: CreateCardState = { front: "", back: "" };

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(createCard, initialState);

  return (
    // React resets the form after the action; the inputs then fall back to
    // defaultValue, which holds the typed values on error and "" on success.
    <form action={formAction} noValidate className="flex flex-col gap-3">
      <input type="hidden" name="deckId" value={deckId} />
      <Field name="front" label="Front" value={state.front} error={state.errors?.front} />
      <Field name="back" label="Back" value={state.back} error={state.errors?.back} />
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {pending ? "Saving…" : "Add card"}
      </button>
    </form>
  );
}

type FieldProps = {
  name: "front" | "back";
  label: string;
  value: string;
  error?: string;
};

function Field({ name, label, value, error }: FieldProps) {
  const id = `card-${name}`;
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        rows={2}
        defaultValue={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="rounded border border-gray-300 px-3 py-2"
      />
      {error && (
        <p id={errorId} role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
