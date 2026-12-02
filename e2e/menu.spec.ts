import { expect, test } from "@playwright/test";
import { watch } from "./helpers";
import { REAL } from "./urls";

test.describe("the Services menu (desktop)", () => {
  test("opens and closes from the keyboard, and Escape returns focus to its button", async ({ page }) => {
    const problems = await watch(page);
    await page.goto(`${REAL}/`);
    const button = page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Services" });
    const panel = page.locator("#services-menu");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(panel).toBeHidden();
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(panel).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toHaveText(/./);
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(button).toBeFocused();
    await page.keyboard.press("Space");
    await expect(panel).toBeVisible();
    await page.keyboard.press("Space");
    await expect(panel).toBeHidden();
    expect(await problems()).toEqual([]);
  });

  test("never opens on hover alone, closes on a click outside, and its links are in the page while closed", async ({ page }) => {
    await page.goto(`${REAL}/insights/`);
    const button = page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Services" });
    const panel = page.locator("#services-menu");
    await expect(panel.locator("a[href='/services/']")).toHaveCount(1);
    await button.hover();
    await expect(panel).toBeHidden();
    await button.click();
    await expect(panel).toBeVisible();
    await page.mouse.click(5, 800);
    await expect(panel).toBeHidden();
  });

  test("a link in it goes to the page and closes it", async ({ page }) => {
    await page.goto(`${REAL}/`);
    await page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Services" }).click();
    await page.locator("#services-menu").getByRole("link", { name: "All services →" }).click();
    await expect(page).toHaveURL(`${REAL}/services/`);
    await expect(page.locator("#services-menu")).toBeHidden();
  });
});

test.describe("the phone menu sheet", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("opens as a sheet, holds the page still, expands Services, and Escape closes it", async ({ page }) => {
    const problems = await watch(page);
    await page.goto(`${REAL}/`);
    await expect(page.getByRole("navigation", { name: "Main" })).toBeHidden();
    const button = page.getByRole("button", { name: "Menu" });
    const sheet = page.locator("#site-menu");
    await expect(sheet).toBeHidden();
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(sheet).toBeVisible();
    await expect(page.locator("body")).toHaveClass(/menu-open/);
    const services = sheet.locator("details");
    await expect(services.getByRole("link", { name: "All services →" })).toBeHidden();
    await services.locator("summary").click();
    await expect(services.getByRole("link", { name: "All services →" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();
    await expect(button).toBeFocused();
    await expect(page.locator("body")).not.toHaveClass(/menu-open/);
    expect(await problems()).toEqual([]);
  });

  test("a link in it goes to the page and closes it", async ({ page }) => {
    await page.goto(`${REAL}/`);
    await page.getByRole("button", { name: "Menu" }).click();
    await page.locator("#site-menu").getByRole("link", { name: "Insights" }).click();
    await expect(page).toHaveURL(`${REAL}/insights/`);
    await expect(page.locator("#site-menu")).toBeHidden();
    await expect(page.locator("body")).not.toHaveClass(/menu-open/);
  });
});
