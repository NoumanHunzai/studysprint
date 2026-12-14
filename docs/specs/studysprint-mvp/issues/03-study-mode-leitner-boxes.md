# 03: Study mode with Leitner boxes

**What to build:** A student clicks "Study" on a deck and goes through every card once, lowest box first. For each card they see the front, reveal the back, and mark "Got it" or "Missed it". Each answer moves the card between boxes and is saved at once. A summary screen ends the session.

Spec: `docs/specs/studysprint-mvp/spec.md` (Leitner rules 1–9, acceptance criteria 23–35).

**Blocked by:** 02 (Add cards to a deck with validation).

**Status:** ready-for-agent

## Acceptance criteria

- [ ] The deck page has a "Study" button linking to the study page. It is disabled when the deck has no cards.
- [ ] The study page for a deck with no cards shows "Add cards first" and a link back to the deck page.
- [ ] The study page for an unknown deck id shows the 404 page.
- [ ] Cards are shown one at a time, box ascending, oldest first within a box. Box 5 cards are included.
- [ ] A card first shows only its front and a "Show answer" button.
- [ ] Clicking "Show answer" shows the back and the buttons "Got it" and "Missed it".
- [ ] Progress is shown as "Card N of M".
- [ ] "Got it" saves a card in box 1–4 one box higher. A card in box 5 stays in box 5.
- [ ] "Missed it" saves the card in box 1.
- [ ] The answer Server Action receives only the card id and correct/wrong. It reads the current box from the database and applies `nextBox`. The client never sends a box number.
- [ ] After either click the next card is shown, front only.
- [ ] Each card is shown exactly once per session. The order is fixed when the session starts.
- [ ] After the last card the page shows "X correct, Y wrong" (e.g. "3 correct, 1 wrong"), a "Study again" button and a link back to the deck page.
- [ ] "Study again" starts a new session ordered by the updated boxes.
- [ ] Leaving mid-session keeps every answer given so far, and the deck page shows the updated boxes.
- [ ] Refreshing the study page starts a new session from the saved boxes.

## Tests to add (write first)

`nextBox`, a pure function, with Vitest:

- [ ] Correct from box 1, 2, 3 and 4 returns 2, 3, 4 and 5.
- [ ] Correct from box 5 returns 5.
- [ ] Wrong from each of boxes 1–5 returns 1.

`sortForStudy`, a pure function, with Vitest:

- [ ] Orders cards by box ascending.
- [ ] Within the same box, orders by oldest creation time first.
- [ ] Returns an empty list for an empty list, and a single card unchanged.
- [ ] Does not mutate the input array.
