# StudySprint MVP

Status: ready-for-agent

## Problem and users

Students who need to memorise facts (vocabulary, definitions, formulas) waste time re-reading everything equally, including what they already know. StudySprint is a tiny web flashcard app for those students: they create decks, add question-and-answer cards, and study a deck in an order that puts the cards they know least first, using Leitner boxes. There is no login, so the app is one shared space: every visitor sees and changes the same decks, cards and progress.

## Solution

A three-page web app:

- **Home (`/`)**: the list of decks and a form to create a deck.
- **Deck page (`/decks/[id]`)**: the deck's cards with their box numbers, a form to add a card, and a "Study" button.
- **Study page (`/decks/[id]/study`)**: one pass through the deck's cards, lowest box first. The student sees the front, reveals the back, and marks themselves right or wrong. Each answer moves the card between boxes and is saved immediately.

## User stories

1. As a student, I can see a list of all decks, so that I can pick one to work on.
2. As a student, I can see how many cards each deck has, so that I know how big it is.
3. As a student, I can create a deck by giving it a name, so that I can group cards by topic.
4. As a student, I can see a clear message when I try to create a deck without a name, so that I know what to fix.
5. As a student, I can see a clear message when a deck name is too long, so that I know what to fix.
6. As a student, I can open a deck, so that I can see its cards.
7. As a student, I can add a card with a front (question) and a back (answer), so that I can build up a deck.
8. As a student, I can see a clear message for each field I got wrong when adding a card, so that I can fix them all at once.
9. As a student, I can keep what I typed when a form is rejected, so that I don't have to retype it.
10. As a student, I can see a new deck or card appear straight after saving, so that I know it worked.
11. As a student, I can see which box each card is in, so that I know how well I know it.
12. As a student, I can start studying a deck, so that I can practise its cards.
13. As a student, I can see only the front of a card first, so that I have to recall the answer.
14. As a student, I can reveal the back of a card, so that I can check my answer.
15. As a student, I can mark a card "Got it", so that it moves up a box and I see it later next time.
16. As a student, I can mark a card "Missed it", so that it goes back to box 1 and I see it early next time.
17. As a student, I can see the cards I know least first, so that my time goes where it is needed.
18. As a student, I can see how far through the session I am, so that I know how much is left.
19. As a student, I can see a summary of correct and wrong answers at the end, so that I know how the session went.
20. As a student, I can study the deck again from the summary, so that I can do another pass.
21. As a student, I can leave a session halfway without losing the answers I already gave, so that an interruption costs nothing.
22. As a student, I can see a helpful message when a deck has no cards, so that I know to add some before studying.
23. As a student, I can see a not-found page for a deck that does not exist, so that a bad link is not confusing.

## Leitner rules

These rules are exact.

1. There are five boxes, numbered 1 to 5.
2. A new card starts in box 1.
3. A correct answer ("Got it") moves the card up exactly one box. A card in box 5 stays in box 5.
4. A wrong answer ("Missed it") moves the card to box 1, whatever box it was in.
5. Study order is box ascending (box 1 first, box 5 last). Within the same box, the oldest card (earliest creation time) comes first.
6. A session is one pass through every card in the deck, including box 5 cards. No card is skipped or retired.
7. Each card is shown exactly once per session. A card answered wrong does not reappear until the next session.
8. The order is fixed when the session starts. Answers given during the session do not reorder it.
9. There are no due dates, intervals or time-based scheduling.

## Acceptance criteria

### Decks

1. Home lists every deck, newest first, showing each deck's name and card count (e.g. "3 cards", "1 card", "0 cards").
2. With no decks, Home shows "No decks yet".
3. Creating a deck with an empty name, or a name of only spaces, shows "Name is required" and creates nothing.
4. Creating a deck with a name of 81 characters shows "Name must be 80 characters or fewer" and creates nothing.
5. Creating a deck with a name of exactly 80 characters succeeds.
6. A deck name is trimmed before it is validated and saved: "  Biology  " is saved as "Biology".
7. Two decks may have the same name.
8. After a successful create, the new deck appears in the list without a manual refresh.
9. Each deck in the list links to its deck page.

### Cards

10. The deck page shows the deck name and its cards, oldest first, each with its front, its back and its box (e.g. "Box 1").
11. With no cards, the deck page shows "No cards yet".
12. Saving a card with an empty front shows "Front is required" and saves nothing.
13. Saving a card with an empty back shows "Back is required" and saves nothing.
14. Saving a card with both fields empty shows both "Front is required" and "Back is required".
15. Saving a card with a front of 201 characters shows "Front must be 200 characters or fewer" and saves nothing.
16. Saving a card with a back of 201 characters shows "Back must be 200 characters or fewer" and saves nothing.
17. A front or back of exactly 200 characters is accepted.
18. A field of only spaces counts as empty. Front and back are trimmed before they are validated and saved, and length is measured after trimming.
19. Each error message is shown next to its field, and the values the student typed stay in the form.
20. A newly saved card appears in the list in box 1 without a manual refresh, and the form is cleared.
21. The same validation runs on the server for every write. A request that bypasses the form is rejected with the same messages.
22. Opening a deck page or study page for an id that does not exist shows the 404 page.

### Study

23. The deck page has a "Study" button linking to the study page. It is disabled when the deck has no cards.
24. Opening the study page for a deck with no cards shows "Add cards first" and a link back to the deck page.
25. The study page shows one card at a time in the order defined by the Leitner rules.
26. A card first shows only its front and a "Show answer" button. The back is not visible.
27. Clicking "Show answer" shows the back and two buttons, "Got it" and "Missed it".
28. The page shows progress as "Card N of M".
29. Clicking "Got it" on a card in box 1, 2, 3 or 4 saves it in the next box up. On a card in box 5 it stays in box 5.
30. Clicking "Missed it" saves the card in box 1.
31. After either click the next card is shown, front only.
32. After the last card the page shows the summary "X correct, Y wrong" (e.g. "3 correct, 1 wrong"), a "Study again" button and a link back to the deck page.
33. "Study again" starts a new session using the updated boxes.
34. Every answer is saved when it is given. Leaving mid-session keeps all answers given so far, and the deck page shows the updated boxes.
35. Refreshing the study page starts a new session from the saved boxes.

### Quality

36. `npm test`, `npm run lint` and `npm run build` all pass.
37. The app is deployed on Vercel and works against the Supabase database.
38. `SUPABASE_SECRET_KEY` does not appear in any client bundle, and the browser makes no requests to Supabase.

## Data model

Two tables. Progress is the `box` column on `cards`; there is no review history.

**`decks`**

| Column | Type | Rules |
|---|---|---|
| `id` | `uuid` | primary key, generated |
| `name` | `text` | required, not blank, max 80 characters |
| `created_at` | `timestamptz` | required, defaults to now |

**`cards`**

| Column | Type | Rules |
|---|---|---|
| `id` | `uuid` | primary key, generated |
| `deck_id` | `uuid` | required, references `decks.id`, cascade on delete |
| `front` | `text` | required, not blank, max 200 characters |
| `back` | `text` | required, not blank, max 200 characters |
| `box` | `smallint` | required, defaults to 1, between 1 and 5 |
| `created_at` | `timestamptz` | required, defaults to now |

```sql
create table decks (
  id uuid primary key default gen_random_uuid(),
  name text not null
    check (btrim(name) <> '' and char_length(name) <= 80),
  created_at timestamptz not null default now()
);

create table cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks (id) on delete cascade,
  front text not null
    check (btrim(front) <> '' and char_length(front) <= 200),
  back text not null
    check (btrim(back) <> '' and char_length(back) <= 200),
  box smallint not null default 1
    check (box between 1 and 5),
  created_at timestamptz not null default now()
);

create index cards_deck_id_idx on cards (deck_id);

-- No policies: only the server, using the secret key, can read or write.
alter table decks enable row level security;
alter table cards enable row level security;
```

The SQL is committed to the repo as one file and run by hand in the Supabase SQL editor. There is no migration tooling. If a `decks` table with a name constraint already exists in the Supabase project, reconcile this SQL with it instead of running it blind.

## Implementation decisions

- **Stack**: Next.js App Router with TypeScript, Tailwind, Supabase Postgres, Vitest, deployed on Vercel, npm.
- **Data access**: every read is in a Server Component and every write is a Server Action. Both use a server-only Supabase client created from `SUPABASE_URL` and `SUPABASE_SECRET_KEY`. No Supabase client exists in client components.
- **Dependency**: `@supabase/supabase-js` is the only package added beyond the Next.js scaffold and Vitest. It is approved.
- **Pure logic module**: four pure functions with no I/O hold all the rules.
  - `nextBox(box, correct)` returns the new box number.
  - `sortForStudy(cards)` returns a new array in study order and does not mutate its input.
  - `validateCard({ front, back })` and `validateDeck({ name })` trim their input and return either the cleaned values or an errors object keyed by field name, holding the exact messages in the acceptance criteria. All failing fields are reported together.
- **Validation layering**: Server Actions call the validators before any write. The database check constraints are a backstop, not the source of messages.
- **Answering a card**: the Server Action takes the card id and whether the answer was correct, reads the card's current box from the database, applies `nextBox`, and saves. The client never sends a box number.
- **Study session state**: the study page loads the deck's cards on the server, orders them with `sortForStudy`, and passes the queue to one client component. That component holds the position, the revealed state and the correct/wrong counts. Nothing about a session is stored in the database.
- **Freshness**: Server Actions revalidate the affected pages so lists update without a manual refresh.
- **Styling**: plain Tailwind, no component library.
- **File size**: files stay under about 200 lines.
- **Secrets**: read only from `process.env`; `.env` files are never committed or printed.

## Testing decisions

- A good test checks external behaviour only: given inputs, assert the returned value. No test asserts on internals or mocks.
- Tests are written first, and no test is deleted or weakened to make it pass.
- The test seam is the pure logic module. All four functions are covered with Vitest unit tests:
  - `nextBox`: correct from each of boxes 1 to 4 moves up one; correct from 5 stays 5; wrong from each of boxes 1 to 5 returns 1.
  - `sortForStudy`: orders by box ascending; breaks ties by oldest first; handles an empty list and a single card; leaves the input array unchanged.
  - `validateCard`: asserts the exact strings "Front is required", "Back is required", "Front must be 200 characters or fewer" and "Back must be 200 characters or fewer"; both errors returned together; whitespace-only is empty; 200 characters passes and 201 fails; returned values are trimmed.
  - `validateDeck`: asserts the exact strings "Name is required" and "Name must be 80 characters or fewer"; whitespace-only is empty; 80 characters passes and 81 fails; the returned name is trimmed.
- There are no end-to-end tests, no database tests and no component tests. Pages and Server Actions are checked by hand against the acceptance criteria.
- There is no prior art in the repo; these are its first tests.

## Out of scope

- Login, accounts, per-user data and sharing.
- Editing or deleting decks or cards. Delete deck is a stretch goal (see below); delete card is out entirely.
- Images, rich text, import and export.
- Stats, charts, streaks and reminders.
- Any paid service or API key besides Supabase. No AI.
- Due dates and time-based spaced repetition.
- Typed answers and automatic marking.
- Review history.
- Rate limiting and spam protection. The public URL is writable by anyone; this is an accepted risk.
- End-to-end, database and component tests.

## Further notes

- **Stretch goal, only after the MVP is deployed**: delete deck from the deck page, behind an "Are you sure?" confirmation step. Deleting a deck deletes its cards, which the `on delete cascade` foreign key already handles.
- Length is measured in the validators with JavaScript string length, which is never shorter than Postgres `char_length`, so anything the validators accept also passes the database constraints.
