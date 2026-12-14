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
