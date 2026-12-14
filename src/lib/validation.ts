// Pure validators: no I/O. They trim input and return either the cleaned
// values or an errors object keyed by field name.

export type Validation<T> =
  | { ok: true; values: T }
  | { ok: false; errors: Partial<Record<keyof T, string>> };

export const DECK_NAME_MAX = 80;

export function validateDeck(input: {
  name: string;
}): Validation<{ name: string }> {
  const name = input.name.trim();

  if (name === "") {
    return { ok: false, errors: { name: "Name is required" } };
  }
  if (name.length > DECK_NAME_MAX) {
    return {
      ok: false,
      errors: { name: `Name must be ${DECK_NAME_MAX} characters or fewer` },
    };
  }
  return { ok: true, values: { name } };
}

export const CARD_FIELD_MAX = 200;

export type CardInput = { front: string; back: string };

/** The error for one already-trimmed card field, or undefined when valid. */
function checkCardField(label: string, value: string): string | undefined {
  if (value === "") return `${label} is required`;
  // Count code points, like Postgres char_length, not UTF-16 units.
  if ([...value].length > CARD_FIELD_MAX) {
    return `${label} must be ${CARD_FIELD_MAX} characters or fewer`;
  }
  return undefined;
}

export function validateCard(input: CardInput): Validation<CardInput> {
  const front = input.front.trim();
  const back = input.back.trim();

  const errors: Partial<Record<keyof CardInput, string>> = {};
  const frontError = checkCardField("Front", front);
  const backError = checkCardField("Back", back);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;

  if (errors.front || errors.back) return { ok: false, errors };
  return { ok: true, values: { front, back } };
}
