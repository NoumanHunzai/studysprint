# StudySprint

A flashcard app: decks of cards, study mode with Leitner boxes.
The PRD and tickets are in this repo (created by /to-spec and /to-tickets).

## Stack
Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest.
Deployed on Vercel. Package manager: npm. No AI or paid APIs.

## Commands
npm run dev | npm test | npm run lint | npm run build

## Rules
- One ticket at a time. Show a plan and wait for approval before coding.
- Write tests first for all logic. Never delete or weaken a test to make it pass.
- Secrets only from process.env. Never print or commit .env files.
- SUPABASE_SECRET_KEY is server-only: use it only in server code, never in client components.
- Validate input on the server: card front and back are required, max 200 characters.
- Ask before adding any new npm package.
- Keep files under ~200 lines. Prefer simple, readable code.

## Agent skills

### Issue tracker

Issues are local markdown files: PRDs at `docs/specs/<feature-slug>/spec.md`, one ticket per file under `docs/specs/<feature-slug>/issues/`. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: one `GLOSSARY.md` at the repo root and ADRs in `docs/adr/`. See `docs/agents/domain.md`.
