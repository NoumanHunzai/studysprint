# Code review: stretch goals (tickets 06 and 07)

Ran `/mattpocock-skills:code-review` on `git diff 27797c6..HEAD` (two passes: repo standards and spec). Result: 0 rule violations, 0 missing requirements, 0 bugs. No code changes needed; the items below were judged style or docs only.

## Findings → outcome
- Box range defined twice in `leitner.ts` → **left**: a style smell with no bug.
- `Box` type only half used, forcing a cast → **left**: style only, and the cast is safe because the schema limits boxes to 1–5.
- `parseDeckId` name and uneven id checks → **left**: naming and consistency, and every path does reject bad ids.
- No test for the `deleteDeck` action itself → **left**: its logic is `parseDeckId`, which is tested, and testing the action would mean mocking the database.
- Malformed id or a database failure shows Next's default error page → **left**: acceptable for a forged request, and the tickets don't ask for a friendly message.
- No login check on delete → **left**: the app has no user accounts, so this isn't a regression.
- Tickets 06 and 07 still unticked and marked "ready-for-agent" → **left**: docs only, your call to update.
- PRD doesn't mention box counts → **left**: docs only.
- Focus handling slightly heavy → **left**: style only.
