/** The header turns compact once the page has moved this far (px). A state, not motion, so it is set for every reader. */
export const SCROLLED_AT = 32;

/** How far down the page the reader is, from 0 at the top to 1 at the foot (1 if the page does not scroll). */
export function pageProgress(scrollTop: number, scrollHeight: number, viewport: number): number {
  const total = scrollHeight - viewport;
  return total > 0 ? Math.min(1, Math.max(0, scrollTop / total)) : 1;
}
