import { expect, type Page } from "@playwright/test";

/**
 * Watches a page for anything the site's Content Security Policy blocked (the browser's own violation events and its
 * console reports) and for script errors. Call before the first goto; check with `expect(problems()).toEqual([])`.
 */
export async function watch(page: Page) {
  const found: string[] = [];
  await page.addInitScript(() => {
    const w = window as unknown as { __csp: string[] };
    w.__csp = [];
    document.addEventListener("securitypolicyviolation", (e) => w.__csp.push(`${e.violatedDirective} blocked ${e.blockedURI || "inline"}`));
  });
  page.on("console", (m) => {
    if (/Content Security Policy|Refused to/i.test(m.text())) found.push(`console: ${m.text()}`);
  });
  page.on("pageerror", (e) => found.push(`script error: ${e.message}`));
  return async () => [...found, ...(await page.evaluate(() => (window as unknown as { __csp?: string[] }).__csp ?? []))];
}

/** The page is no wider than the window: nothing scrolls sideways. */
export async function expectNoOverflow(page: Page, label: string) {
  const { scroll, inner } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, inner: window.innerWidth }));
  expect(scroll, `${label} at ${inner}px wide`).toBeLessThanOrEqual(inner);
}
