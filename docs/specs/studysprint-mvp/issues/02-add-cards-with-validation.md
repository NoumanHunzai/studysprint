# 02: Add cards to a deck with validation

**What to build:** A student opens a deck, sees its cards with their box numbers, adds a card with a front and a back, and sees it appear in box 1. Bad input is rejected with an exact message for each field.

Spec: `docs/specs/studysprint-mvp/spec.md` (acceptance criteria 10–22).

**Blocked by:** 01 (App skeleton, create a deck, list decks).

**Status:** ready-for-agent

## Acceptance criteria

- [ ] The deck page shows the deck name and its cards, oldest first, each with its front, its back and its box (e.g. "Box 1").
- [ ] With no cards, the deck page shows "No cards yet".
- [ ] Saving a card with an empty front shows "Front is required" and saves nothing.
- [ ] Saving a card with an empty back shows "Back is required" and saves nothing.
- [ ] Saving a card with both fields empty shows both messages.
- [ ] A front of 201 characters shows "Front must be 200 characters or fewer" and saves nothing.
- [ ] A back of 201 characters shows "Back must be 200 characters or fewer" and saves nothing.
- [ ] A front or back of exactly 200 characters is accepted.
- [ ] A whitespace-only field counts as empty. Front and back are trimmed before validation and saving.
- [ ] Each error is shown next to its field and the typed values stay in the form.
- [ ] A saved card appears in the list in box 1 without a manual refresh, and the form is cleared.
- [ ] Validation runs in the Server Action, so a request that bypasses the form is rejected with the same messages.
- [ ] Adding a card to a deck id that does not exist saves nothing.
- [ ] The card count on Home reflects the new card.
- [ ] The deck page has a link back to Home.

## Tests to add (write first)

`validateCard`, a pure function, with Vitest:

- [ ] Empty front returns exactly "Front is required".
- [ ] Empty back returns exactly "Back is required".
- [ ] Both empty returns both messages together, keyed by field.
- [ ] Whitespace-only front and back count as empty.
- [ ] 201-character front returns exactly "Front must be 200 characters or fewer".
- [ ] 201-character back returns exactly "Back must be 200 characters or fewer".
- [ ] 200 characters passes for each field.
- [ ] Valid values are returned trimmed, and length is measured after trimming.
