import { expect, test } from "@playwright/test";

test("home page renders the profile with one h1", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Bartłomiej Baryń/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Senior Software Engineer | Web, Mobile & Desktop");
  await expect(page.locator("#work")).toBeAttached();
});

test("language choice survives a reload", async ({ page }) => {
  await page.goto("/");
  // the switch is in the nav and the footer; use the nav one
  await page.getByRole("banner").getByRole("button", { name: "pl", exact: true }).click();
  await expect(page.getByRole("link", { name: "Projekty", exact: true })).toBeVisible();

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "pl");
  await expect(page.getByRole("link", { name: "Projekty", exact: true })).toBeVisible();
});

test("theme follows the OS, and a manual choice wins and survives a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const html = page.locator("html");
  const toggle = page.getByRole("button", { name: "Dark mode" });
  await expect(html).toHaveClass(/\bdark\b/);
  await expect(toggle).toHaveAttribute("aria-pressed", "true");

  await toggle.click();
  await expect(html).not.toHaveClass(/\bdark\b/);
  await page.reload();
  await expect(html).not.toHaveClass(/\bdark\b/);
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
});

test("robots.txt and sitemap.xml are served", async ({ request }) => {
  for (const path of ["/robots.txt", "/sitemap.xml"]) {
    expect((await request.get(path)).ok(), path).toBe(true);
  }
});

test.describe("phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("hamburger holds every section and back-to-top returns to the top", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Work", exact: true })).toBeHidden(); // inline links only from sm up
    const backToTop = page.getByRole("link", { name: "Back to top" });
    await expect(backToTop).toBeHidden();

    const menuButton = page.getByRole("button", { name: "Menu" });
    await menuButton.click();
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("menuitem")).toHaveText(["Overview", "Work", "Experience", "Contact"]);

    await page.getByRole("menuitem", { name: "Experience" }).click();
    await expect(page.getByRole("menu")).toBeHidden();
    await expect(page.locator("#experience")).toBeFocused(); // focus follows the pick, not back to the button
    await expect.poll(() => page.evaluate(() => document.getElementById("experience")!.getBoundingClientRect().top)).toBeLessThan(200);

    await expect(backToTop).toBeVisible();
    await backToTop.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(10);
    await expect(backToTop).toBeHidden();
  });

  test("menu works from the keyboard", async ({ page }) => {
    await page.goto("/");
    const menuButton = page.getByRole("button", { name: "Menu" });
    await menuButton.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("menu")).toBeVisible();

    await page.keyboard.press("Escape"); // close without a pick: focus returns to the button
    await expect(page.getByRole("menu")).toBeHidden();
    await expect(menuButton).toBeFocused();

    await page.keyboard.press("Enter");
    await expect(page.getByRole("menuitem", { name: "Overview" })).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("menuitem", { name: "Contact" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#contact")).toBeFocused();
  });
});
