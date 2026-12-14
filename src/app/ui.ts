// Shared Tailwind class strings, so every page uses the same building blocks.
// Colours and type come from the tokens in globals.css.

/** The centred column every page sits in. */
export const page =
  "mx-auto flex w-full max-w-xl flex-col gap-10 px-4 pt-8 pb-16 sm:px-6 sm:pt-14";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 font-bold transition-colors motion-reduce:transition-none";

/** Primary action: the only place the accent colour appears. */
export const primaryButton = `${buttonBase} bg-accent text-white hover:bg-accent-strong disabled:cursor-wait disabled:opacity-70`;

/** Secondary action: ink outline on the page background. */
export const secondaryButton = `${buttonBase} border-2 border-ink bg-card text-ink hover:bg-ink/5 disabled:cursor-wait disabled:opacity-70`;

/** Destructive action: the secondary shape, in the danger colour. */
export const dangerButton = `${buttonBase} border-2 border-danger bg-card text-danger hover:bg-danger/5 disabled:cursor-wait disabled:opacity-70`;

/** A button that cannot be used yet: flat, dashed and muted. */
export const disabledButton = `${buttonBase} cursor-not-allowed border-2 border-dashed border-line bg-transparent text-ink-muted`;

/** Plain text link. */
export const textLink =
  "rounded-sm text-ink underline decoration-line decoration-2 underline-offset-4 hover:decoration-ink";

/** Small link back up the hierarchy, above the page title. */
export const backLink =
  "self-start rounded-sm text-sm text-ink-muted hover:text-ink hover:underline underline-offset-4";

export const label = "text-sm font-bold";

/** Text input or textarea. The border turns red when aria-invalid is set. */
export const field =
  "w-full min-w-0 rounded-lg border-2 border-line bg-card px-3 py-2.5 text-base text-ink hover:border-ink-muted aria-invalid:border-danger";

/** Validation message shown under its field. */
export const errorText = "text-sm font-bold text-danger";

/** Section heading inside a page. */
export const sectionHeading = "text-lg font-bold";

/** One tile in the row of Leitner box counts on the deck page. */
export const boxCountTile =
  "flex min-w-0 flex-col items-center gap-0.5 rounded-lg border-2 border-line bg-card px-1 py-2 sm:py-3";

/** Shown when a list or page has nothing in it yet. */
export const emptyState =
  "rounded-lg border-2 border-dashed border-line px-4 py-8 text-center text-ink-muted";
