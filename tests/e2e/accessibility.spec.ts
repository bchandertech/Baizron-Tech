import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("the app shell renders", async ({ page }) => {
  const response = await page.goto("/");

  expect(response?.ok()).toBe(true);
  await expect(page).toHaveTitle(
    "AI-Powered Technology & Digital Solutions | Baizron Technology",
  );
  await expect(page.locator("main")).toBeAttached();
  await expect(page.locator("main")).toHaveAttribute("id", "main-content");

  const accessibilityScan = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(accessibilityScan.violations).toEqual([]);
});

test("home navigation uses the root path and returns to the top", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo({ top: 600, behavior: "instant" }));
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(0);

  const homeLink = page
    .getByRole("navigation", { name: "Primary navigation" })
    .getByRole("link", { name: "Home" });
  await expect(homeLink).toHaveAttribute("href", "/");
  await homeLink.click();

  await page.waitForFunction(() => window.scrollY === 0, undefined, {
    timeout: 10000,
  });
  await expect(page).toHaveURL((url) => url.pathname === "/" && !url.hash);
});
