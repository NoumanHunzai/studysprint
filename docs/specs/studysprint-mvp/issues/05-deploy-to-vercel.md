# 05: Deploy to Vercel

**What to build:** The app runs at a public Vercel URL against the Supabase database, and every later push to `main` deploys automatically. This is done early, straight after ticket 01, so tickets 02–04 ship to production as they land.

Spec: `docs/specs/studysprint-mvp/spec.md` (acceptance criteria 36–38).

**Blocked by:** 01 (App skeleton, create a deck, list decks). It does not depend on 02, 03 or 04.

**Status:** ready-for-human

This ticket needs the Vercel account and the Supabase secret key, so a human does the dashboard steps. An agent can do the checks.

## Acceptance criteria

- [ ] The repo is pushed to a Git host and connected to a Vercel project.
- [ ] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set as Vercel environment variables for Production. Neither is prefixed `NEXT_PUBLIC_`.
- [ ] No `.env` file and no secret value is committed or printed in logs.
- [ ] The production build succeeds on Vercel.
- [ ] On the production URL, creating a deck works and the deck is still listed after a reload.
- [ ] On the production URL, the validation message "Name is required" appears for an empty name.
- [ ] `SUPABASE_SECRET_KEY` does not appear in any client bundle: searching the build's static output for the key's value finds nothing.
- [ ] The browser makes no requests to the Supabase domain (checked in the network tab).
- [ ] A push to `main` triggers a new production deployment.
- [ ] The production URL is recorded in the README.

## Tests to add

- [ ] No new automated tests: this ticket adds no logic. `npm test`, `npm run lint` and `npm run build` pass locally before the first deploy.
- [ ] The production checks above are done by hand and noted under `## Comments` in this file.
