// Pure id checks: no I/O, safe to import anywhere (and to unit test).

const UUID_PATTERN = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** Rejects malformed ids before they reach a uuid column. */
export function isUuid(id: string): boolean {
  return UUID_PATTERN.test(id);
}

/** The deck id from form data, or null when it is missing or malformed. */
export function parseDeckId(value: FormDataEntryValue | null): string | null {
  return typeof value === "string" && isUuid(value) ? value : null;
}
