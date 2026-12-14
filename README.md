# StudySprint

A tiny flashcard app: create decks, add cards (question on the front, answer on the back), and study them with Leitner boxes.

- PRD: [docs/specs/studysprint-mvp/spec.md](docs/specs/studysprint-mvp/spec.md)
- Tickets: [docs/specs/studysprint-mvp/issues/](docs/specs/studysprint-mvp/issues/)
- Live URL: https://studysprint-lemon.vercel.app/

## Stack
Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest. Deployed on Vercel.

## Run locally
1. Run `supabase/schema.sql` in the Supabase SQL editor.
2. Copy `.env.example` to `.env.local` and fill in `SUPABASE_URL` and `SUPABASE_SECRET_KEY`.
3. `npm install`, then `npm run dev` and open http://localhost:3000.

## Commands
`npm run dev` | `npm test` | `npm run lint` | `npm run build`

## Leitner rules
Boxes 1–5. A correct answer moves a card up one box (box 5 stays 5); a wrong answer sends it to box 1. A session shows every card once, lowest box first, oldest first within a box.
