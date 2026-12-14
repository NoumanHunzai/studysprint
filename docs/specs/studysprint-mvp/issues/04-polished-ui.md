# 04: Polished UI

**What to build:** The three pages look and feel like a calm study app instead of an unstyled scaffold. Use the `frontend-design` skill. Behaviour and every user-facing string stay exactly as the spec defines them; this ticket changes presentation only.

Spec: `docs/specs/studysprint-mvp/spec.md`.

**Blocked by:** 03 (Study mode with Leitner boxes).

**Status:** ready-for-agent

## Design direction

- Calm and uncluttered, with generous spacing.
- Warm off-white page background.
- One strong accent colour, used for primary actions and nowhere else.
- On the study page, a big centred card that flips from front to back.
- Clear, large "Got it" and "Missed it" buttons that are easy to tell apart.
- Works on a phone.

## Acceptance criteria

- [ ] The `frontend-design` skill is used to set the visual direction before any styling is written.
- [ ] All three pages share one background, one type scale and one accent colour, defined in one place.
- [ ] Styling is plain Tailwind. No component library and no new npm package.
- [ ] On the study page the card is large and centred, and clicking "Show answer" flips it to show the back.
- [ ] With reduced motion requested by the device, the card changes face without the flip animation.
- [ ] "Got it" and "Missed it" are visually distinct by more than colour alone, and each is at least 44px tall.
- [ ] At 375px wide, no page scrolls sideways, and the card and both answer buttons fit on screen without scrolling for a 200-character front and back.
- [ ] Forms, error messages, empty states ("No decks yet", "No cards yet", "Add cards first") and the summary screen are styled consistently.
- [ ] Every button and link has a visible keyboard focus style, and text meets WCAG AA contrast against its background.
- [ ] The disabled "Study" button looks disabled.
- [ ] Every string and behaviour in spec acceptance criteria 1–35 still holds.
- [ ] No file exceeds about 200 lines.
- [ ] `npm test`, `npm run lint` and `npm run build` pass.

## Tests to add

- [ ] No new tests: this ticket adds no logic. All existing tests pass unchanged, and none is edited.
- [ ] If any logic is introduced after all, it goes in a pure function with a test written first.
- [ ] Check by hand at 375px and at desktop width: create a deck, add a card, trigger each validation error, run a full study session.
