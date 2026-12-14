# Reflection (draft — edit into your own words)

1. **Which /grill-me recommendation did I disagree with, and why?**
   Q2 recommended create *and delete* for decks and cards. I said no: adding is enough for a 2-hour build, and delete brings confirm dialogs, cascade behaviour and extra tests, so delete deck became a stretch goal only. I also changed the deck-name limit from 100 to 80 characters to match the database check constraint.

2. **What did I cut from scope, and why?**
   Login and sharing, editing and deleting, images and import/export, stats and streaks, real Leitner due dates, and typed answers. Each one adds hidden work (auth, date logic, answer matching) that would cost the time needed for tests, commits and the deploy.

3. **One bug that a test or git diff caught.**
   While writing validateCard tests, the review found that lengths were counted in JavaScript UTF-16 units, so 200 emoji were rejected even though Postgres `char_length` accepts them. A failing test was added first, then the count was fixed to real characters.

4. **CLAUDE.md rules vs a skill like tdd.**
   CLAUDE.md holds this project's always-on rules (stack, secrets, limits, ask before adding packages) and is loaded every session. A skill is a reusable recipe for one kind of job (red → green test-first loop) that is pulled in only when the task fits, in any project.

5. **Why .env.local must never be committed, and where keys live in production.**
   It holds the Supabase secret key, which bypasses row level security and gives full read/write access to the database; on a public repo anyone could use it. In production the keys live in Vercel's Environment Variables settings, injected at build and run time.
