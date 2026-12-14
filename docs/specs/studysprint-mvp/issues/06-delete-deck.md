# 06: Delete a deck (stretch)

**What to build:** On the deck page, a student can delete the deck after confirming an "Are you sure?" step. The deck and all its cards are removed and the student lands back on Home.

Spec: `docs/specs/studysprint-mvp/spec.md` (Further notes: stretch goal).

**Blocked by:** 03 (Study mode).

**Status:** done

## Acceptance criteria

- [x] The deck page has a "Delete deck" button, styled as a secondary/danger action.
- [x] Clicking it does not delete anything; it shows "Are you sure? This deletes the deck and all its cards." with "Yes, delete" and "Cancel".
- [x] "Cancel" hides the confirmation and deletes nothing.
- [x] "Yes, delete" deletes the deck in a Server Action (cards go via `on delete cascade`), revalidates Home and redirects to `/`.
- [x] The deleted deck no longer appears on Home; visiting its URL shows the 404 page.
- [x] The Server Action rejects a malformed deck id without touching the database.
- [x] No new npm packages. Database access stays server-only.

## Tests to add (write first)

- [x] Any new pure logic (e.g. parsing the deck id from form data) has Vitest tests written first.
