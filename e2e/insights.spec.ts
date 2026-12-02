import { expect, test } from "@playwright/test";
import { watch } from "./helpers";
import { REAL, SAMPLE } from "./urls";

test.describe("Insights as it ships: no articles yet", () => {
  test("the list says so plainly, with no search box and no invented article", async ({ page }) => {
    const problems = await watch(page);
    await page.goto(`${REAL}/insights/`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Plain advice on IT service management, written to be used");
    await expect(page.getByRole("status")).toContainText("No articles yet");
    await expect(page.getByRole("status")).toContainText("There are no articles yet.");
    await expect(page.getByRole("searchbox")).toHaveCount(0);
    await expect(page.locator("article.card.art")).toHaveCount(0);
    await expect(page.getByRole("navigation", { name: "Categories" }).getByRole("link")).toHaveCount(5);
    expect(await problems()).toEqual([]);
  });

  test("each category says it has no articles yet, and links back to all articles", async ({ page }) => {
    await page.goto(`${REAL}/insights/category/it-strategy-and-leadership/`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("IT strategy and leadership");
    await expect(page.getByRole("status")).toContainText("No articles in this category yet");
    await expect(page.getByRole("status")).toContainText("Articles on IT strategy and leadership will appear here.");
    await page.getByRole("link", { name: "All articles" }).first().click();
    await expect(page).toHaveURL(`${REAL}/insights/`);
  });

  test("the never-listed stand-in address says not found and is not indexed", async ({ page }) => {
    await page.goto(`${REAL}/insights/no-articles-yet/`);
    // Next adds its own "noindex" to a not-found page beside the site's; every one says noindex.
    const robots = await page.locator('meta[name="robots"]').evaluateAll((m) => m.map((e) => e.getAttribute("content")));
    expect(robots.length).toBeGreaterThan(0);
    for (const r of robots) expect(r).toContain("noindex");
    expect(await (await page.request.get(`${REAL}/sitemap.xml`)).text()).not.toContain("no-articles-yet");
  });
});

test.describe("Insights with test articles (a throwaway copy)", () => {
  test("the list leads with the featured article and leaves the draft out", async ({ page }) => {
    const problems = await watch(page);
    await page.goto(`${SAMPLE}/insights/`);
    await expect(page.locator("article.card.art.featured")).toContainText("[Test] Why leaver processes fail quietly");
    await expect(page.locator("article.card.art")).toHaveCount(4);
    await expect(page.getByText("[Test] A draft nobody sees")).toHaveCount(0);
    expect(await problems()).toEqual([]);
  });

  test("the search filters in the browser, keeps the query in the address, and says when nothing matches", async ({ page }) => {
    const problems = await watch(page);
    await page.goto(`${SAMPLE}/insights/`);
    const box = page.getByRole("searchbox", { name: "Search articles" });
    await box.fill("catalogue");
    await page.getByRole("button", { name: "Search" }).click();
    await expect(page.getByText("1 article matches “catalogue”.")).toBeVisible();
    await expect(page.locator("article.card.art")).toHaveCount(1);
    await expect(page.locator("article.card.art")).toContainText("[Test] What a service catalogue is for");
    await expect(page).toHaveURL(`${SAMPLE}/insights/?q=catalogue`);
    await box.fill("leavers returns");
    await box.press("Enter");
    await expect(page.locator("article.card.art")).toHaveCount(2);
    await box.fill("onboarding spreadsheets");
    await box.press("Enter");
    await expect(page.getByRole("heading", { name: "No articles match “onboarding spreadsheets”" })).toBeVisible();
    await page.getByRole("button", { name: "Clear the search" }).click();
    await expect(page).toHaveURL(`${SAMPLE}/insights/`);
    await expect(page.locator("article.card.art")).toHaveCount(4);
    await expect(box).toBeFocused();
    expect(await problems()).toEqual([]);
  });

  test.describe("without JavaScript", () => {
    test.use({ javaScriptEnabled: false });

    test("the search form still submits to /insights/?q=, the policy allows it, the list shows every article, and a note says the search did not run (BUG-289)", async ({ page }) => {
      // No page script runs here, so the policy is watched through the browser's own console reports.
      const reports: string[] = [];
      page.on("console", (m) => {
        if (/Content Security Policy|Refused to/i.test(m.text())) reports.push(m.text());
      });
      await page.goto(`${SAMPLE}/insights/`);
      const box = page.getByRole("searchbox", { name: "Search articles" });
      await box.fill("catalogue");
      const [response] = await Promise.all([page.waitForResponse((r) => r.url().startsWith(`${SAMPLE}/insights/?q=`)), box.press("Enter")]);
      expect(response.status()).toBe(200);
      await expect(page).toHaveURL(`${SAMPLE}/insights/?q=catalogue`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Plain advice on IT service management, written to be used");
      await expect(page.locator("article.card.art")).toHaveCount(4);
      // Playwright switches scripts off without the browser showing <noscript> (a browser with JavaScript off does),
      // so the note is checked in the page's HTML, straight after the form.
      expect(await page.locator("form[role=search] + noscript").textContent()).toContain("The search needs JavaScript, which is switched off in this browser. Browse a category instead.");
      expect(reports).toEqual([]);
    });
  });

  test("a search in the address (?q=) runs when the page loads", async ({ page }) => {
    await page.goto(`${SAMPLE}/insights/?q=offboarding`);
    await expect(page.getByRole("searchbox", { name: "Search articles" })).toHaveValue("offboarding");
    await expect(page.locator("article.card.art")).toHaveCount(1);
    await expect(page.locator("article.card.art")).toContainText("[Test] Why leaver processes fail quietly");
  });

  test("an article shows its byline, body (raw HTML as text), share link, related articles and the closing question", async ({ page }) => {
    const problems = await watch(page);
    await page.goto(`${SAMPLE}/insights/test-leavers/`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("[Test] Why leaver processes fail quietly");
    await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toContainText("Joiners, movers, leavers and returns");
    await expect(page.locator(".article-body blockquote")).toHaveText("A pull quote for the test.");
    await expect(page.locator(".article-body")).toContainText("Some <b>raw HTML</b>, shown as text.");
    await expect(page.locator(".article-body b")).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Share on LinkedIn" }).first()).toHaveAttribute("href", /^https:\/\/www\.linkedin\.com\/sharing\/share-offsite\/\?url=/);
    // One other leaver article, then the newest of the rest: a mixed list, so the general heading.
    await expect(page.getByRole("heading", { name: "More from Ignova Insights" })).toBeVisible();
    await expect(page.locator(".band.grey article.card.art").first()).toContainText("[Test] Equipment returns, nothing left behind");
    await expect(page.getByRole("heading", { name: "Is this your leaver process?" })).toBeVisible();
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/insights\/og\/test-leavers\.png$/);
    expect((await page.request.get(`${SAMPLE}/insights/og/test-leavers.png`)).headers()["content-type"]).toBe("image/png");
    expect(await problems()).toEqual([]);
  });

  test("a category with articles lists them, and one without says so", async ({ page }) => {
    await page.goto(`${SAMPLE}/insights/category/joiners-movers-leavers/`);
    await expect(page.locator("article.card.art")).toHaveCount(2);
    await expect(page.getByText("2 articles in this category.")).toBeVisible();
    await page.goto(`${SAMPLE}/insights/category/it-strategy-and-leadership/`);
    await expect(page.getByRole("status")).toContainText("No articles in this category yet");
  });
});
