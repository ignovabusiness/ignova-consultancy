import { expect, test } from "@playwright/test";
import words from "./words-dec402.json" with { type: "json" };
import { REAL } from "./urls";

// DEC-402 batch 1: every visitor text of main 516ebdff's Services hub, area pages and Book survives the new design,
// with only the Product Manager's tier 1 changes (the Designer's check_words.py, design b76197b1; the list and how it
// was made: e2e/words-dec402.json). The browser tests build before launch, without a Microsoft Bookings link, so the
// two texts that only a launch build shows are checked by app/book/page.test.tsx instead.

type Entry = { source: string; text: string; pages: string[]; bookingOnly?: boolean };
const entries = (words.texts as Entry[]).filter((e) => !e.bookingOnly);
const pages = [...new Set(entries.flatMap((e) => e.pages))];

test.use({ javaScriptEnabled: false });

test("every text from the four sources is on its pages", async ({ page }) => {
  const shown = new Map<string, string>();
  for (const path of pages) {
    const res = await page.goto(`${REAL}${path}`);
    expect(res?.status(), path).toBe(200);
    // What a visitor sees: the page's text without its scripts (the page's own data repeats every string) and without
    // text for screen readers only (the hub's "See the page" links name their area to a screen reader).
    shown.set(path, await page.evaluate(() => {
      const body = document.body.cloneNode(true) as HTMLElement;
      body.querySelectorAll("script, style, template, noscript, .visually-hidden").forEach((el) => el.remove());
      return (body.textContent ?? "").replace(/\s+/g, " ");
    }));
  }
  const missing = entries.filter((e) => !e.pages.some((p) => shown.get(p)!.includes(e.text))).map((e) => `${e.source}: ${e.text.slice(0, 100)}`);
  expect(entries.length).toBeGreaterThan(150);
  expect(missing).toEqual([]);
});
