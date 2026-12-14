# 01: App skeleton, create a deck, list decks

**What to build:** A student opens Home, sees the list of decks, creates a deck by name, and sees it appear in the list, saved in Supabase. This ticket also stands up everything later tickets build on: the Next.js app (App Router, TypeScript), Tailwind, Vitest, the server-only Supabase client, and the schema SQL file for both tables.

Spec: `docs/specs/studysprint-mvp/spec.md` (acceptance criteria 1–9, data model, implementation decisions).

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

## Acceptance criteria

- [ ] `npm run dev`, `npm test`, `npm run lint` and `npm run build` all work.
- [ ] The schema SQL from the spec (both `decks` and `cards`, constraints, index, RLS enabled with no policies) is committed as one file.
- [ ] An example env file lists `SUPABASE_URL` and `SUPABASE_SECRET_KEY` with empty values. No real `.env` file is committed.
- [ ] The Supabase client is created only in server code from `process.env`, and cannot be imported into a client component.
- [ ] `@supabase/supabase-js` is the only dependency added beyond the Next.js scaffold, Tailwind and Vitest.
- [ ] Home lists every deck, newest first, with its name and card count ("0 cards", "1 card", "3 cards").
- [ ] With no decks, Home shows "No decks yet".
- [ ] Creating a deck with an empty or whitespace-only name shows "Name is required" and creates nothing.
- [ ] Creating a deck with an 81-character name shows "Name must be 80 characters or fewer" and creates nothing.
- [ ] A name of exactly 80 characters is accepted.
- [ ] The name is trimmed before validation and saving ("  Biology  " is saved as "Biology").
- [ ] Two decks may share a name.
- [ ] The error is shown next to the field and the typed value stays in the form.
- [ ] After a successful create, the deck appears in the list without a manual refresh.
- [ ] Validation runs in the Server Action, so a request that bypasses the form is rejected with the same messages.
- [ ] Each deck links to `/decks/[id]`, which for now shows the deck name. An unknown id shows the 404 page.

## Tests to add (write first)

`validateDeck`, a pure function, with Vitest:

- [ ] Empty name returns exactly "Name is required".
- [ ] Whitespace-only name returns exactly "Name is required".
- [ ] 81 characters returns exactly "Name must be 80 characters or fewer".
- [ ] 80 characters passes.
- [ ] A valid name is returned trimmed.
- [ ] Length is measured after trimming (80 characters plus surrounding spaces passes).

## Human steps

- Create the Supabase project, run the schema SQL in the SQL editor, and put `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in `.env.local`. If a `decks` table already exists, reconcile it with the schema file first.
