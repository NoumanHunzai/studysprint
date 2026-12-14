"use client";

import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { deleteDeck } from "@/app/deck-actions";
import { dangerButton, secondaryButton } from "@/app/ui";

/**
 * Two-step delete: the first click only asks "Are you sure?". Nothing is
 * deleted until "Yes, delete" submits the form to the Server Action.
 */
export function DeleteDeckButton({ deckId }: { deckId: string }) {
  const [confirming, setConfirming] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const deleteRef = useRef<HTMLButtonElement>(null);
  const wasConfirming = useRef(false);

  // Move focus into the question when it appears, and back when it closes.
  useEffect(() => {
    if (confirming) cancelRef.current?.focus();
    else if (wasConfirming.current) deleteRef.current?.focus();
    wasConfirming.current = confirming;
  }, [confirming]);

  if (!confirming) {
    return (
      <button
        ref={deleteRef}
        type="button"
        onClick={() => setConfirming(true)}
        className={`${dangerButton} sm:self-start`}
      >
        Delete deck
      </button>
    );
  }

  return (
    <form
      action={deleteDeck}
      role="group"
      aria-labelledby="delete-deck-question"
      className="flex flex-col gap-4 rounded-lg border-2 border-danger bg-card p-4"
    >
      <input type="hidden" name="deckId" value={deckId} />
      <p id="delete-deck-question" className="font-bold">
        Are you sure? This deletes the deck and all its cards.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <ConfirmButton />
        <CancelButton ref={cancelRef} onCancel={() => setConfirming(false)} />
      </div>
    </form>
  );
}

function ConfirmButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={dangerButton}>
      {pending ? "Deleting…" : "Yes, delete"}
    </button>
  );
}

type CancelProps = {
  ref: React.Ref<HTMLButtonElement>;
  onCancel: () => void;
};

function CancelButton({ ref, onCancel }: CancelProps) {
  const { pending } = useFormStatus();
  return (
    <button
      ref={ref}
      type="button"
      disabled={pending}
      onClick={onCancel}
      className={secondaryButton}
    >
      Cancel
    </button>
  );
}
