import { expect, test } from "@playwright/test";
import { expectNoOverflow, settledHeaderBottom, watch } from "./helpers";
import { REAL } from "./urls";

// The Services hub and the area pages in the new design (DEC-402 batch 1 part A): the inner hero and its panel, the
// "On this page" links, the numbered sections, the chips, the hub's rows, the shared steps and the close.

const WIDTHS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
];
const AREA_PAGES = ["itsm-consultancy", "automation-and-productivity", "it-strategy-and-leadership", "joiners-movers-leavers"];

for (const viewport of WIDTHS) {
  test.describe(`Services at ${viewport.width}px wide`, () => {
    test.use({ viewport, reducedMotion: "reduce" });

    test("no page scrolls sideways and the policy blocks nothing", async ({ page }) => {
      const problems = await watch(page);
      for (const path of ["/services/", ...AREA_PAGES.map((a) => `/services/${a}/`)]) {
        await page.goto(`${REAL}${path}`, { waitUntil: "networkidle" });
        await expectNoOverflow(page, path);
      }
      expect(await problems()).toEqual([]);
    });

    test("each \"On this page\" link brings its section's heading into view below the header", async ({ page }) => {
      await page.goto(`${REAL}/services/itsm-consultancy/`);
      const links = page.getByRole("navigation", { name: "On this page" }).getByRole("link");
      const count = await links.count();
      expect(count).toBeGreaterThan(2);
      for (let i = 0; i < count; i++) {
        const href = (await links.nth(i).getAttribute("href"))!;
        await page.goto(`${REAL}/services/itsm-consultancy/${href}`);
        const headerBottom = await settledHeaderBottom(page);
        const top = await page.locator(`${href} h2`).first().evaluate((h) => h.getBoundingClientRect().top);
        // 1px tolerance for sub-pixel layout.
        expect(top, href).toBeGreaterThanOrEqual(headerBottom - 1);
        expect(top, href).toBeLessThan(viewport.height);
      }
    });
  });
}

test.describe("Services, the content", () => {
  test.use({ reducedMotion: "reduce" });

  test("the hub: four rows, each link names its area for screen readers, the shared steps and both close buttons", async ({ page }) => {
    await page.goto(`${REAL}/services/`);
    await expect(page.locator("h1")).toHaveText("Advice and guidance on IT service management, automation and strategy");
    await expect(page.locator(".hero-panel dt")).toHaveText(["Areas", "Specialism", "How", "Starts with"]);
    await expect(page.locator("#areas .row")).toHaveCount(4);
    for (const name of ["ITSM consultancy", "Automation and productivity", "IT strategy and leadership", "Joiners, movers, leavers and returns"]) {
      await expect(page.getByRole("link", { name: `See the page on ${name} →` })).toHaveCount(1);
    }
    await expect(page.locator("#how-it-works .label-caps").first()).toHaveText("How it works");
    await expect(page.locator("#how-it-works h2")).toHaveText("How we work with you");
    await expect(page.locator("#how-it-works .step-card, #how-it-works .stair")).toHaveCount(4);
    const close = page.locator(".page-close");
    await expect(close.getByRole("link", { name: "Book a free consultation" })).toBeVisible();
    await expect(close.getByRole("link", { name: "Contact us" })).toBeVisible();
  });

  test("no page says \"Write to us\", and the hero offers Book and Contact us", async ({ page }) => {
    for (const path of ["/services/", ...AREA_PAGES.map((a) => `/services/${a}/`)]) {
      await page.goto(`${REAL}${path}`);
      await expect(page.getByText("Write to us"), path).toHaveCount(0);
      const hero = page.locator(".page-hero");
      await expect(hero.getByRole("link", { name: "Contact us" }), path).toHaveCount(1);
      await expect(hero.locator("p.note"), path).toContainText("over Teams");
    }
  });

  test("an area page: numbered sections from 01, the chips are plain tags, not links or buttons", async ({ page }) => {
    await page.goto(`${REAL}/services/itsm-consultancy/`);
    const numerals = await page.locator(".numeral").allTextContents();
    expect(numerals[0]).toBe("01");
    expect(numerals).toEqual(numerals.map((_, i) => String(i + 1).padStart(2, "0")));
    const chips = page.locator(".chipset .chip");
    expect(await chips.count()).toBeGreaterThan(0);
    await expect(page.locator(".chipset a, .chipset button")).toHaveCount(0);
    const border = await chips.first().evaluate((c) => getComputedStyle(c).borderTopWidth);
    expect(border).toBe("0px");
    await expect(page.locator(".ph-wide")).toHaveCount(0);
  });

  test("the header's Book button is outlined and the current page on /book/ only", async ({ page }) => {
    const button = page.locator("header .right .btn");
    await page.goto(`${REAL}/services/`);
    await expect(button).toHaveClass(/primary/);
    await expect(button).not.toHaveAttribute("aria-current", "page");
    await page.goto(`${REAL}/book/`);
    await expect(button).toHaveClass(/secondary/);
    await expect(button).toHaveAttribute("aria-current", "page");
    // Readable on the dark header: light text, not charcoal.
    const color = await button.evaluate((b) => getComputedStyle(b).color);
    expect(color).toBe("rgb(255, 255, 255)");
  });

  test("on a phone the header's Book button keeps one line, outlined or not", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const button = page.locator("header .right .btn");
    for (const path of ["/services/", "/book/"]) {
      await page.goto(`${REAL}${path}`);
      expect(await button.evaluate((b) => getComputedStyle(b).whiteSpace), path).toBe("nowrap");
      const height = await button.evaluate((b) => b.getBoundingClientRect().height);
      expect(height, path).toBeLessThan(48);
    }
  });
});
