import { expect, test } from "@playwright/test";

test("exposes career content and case studies without JavaScript", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/");
  await expect(page.locator("#hero-title")).toHaveCSS("opacity", "1");
  await expect(page.getByText("Digital Services Cambridge Limited (ROHQ)", { exact: false })).toBeVisible();
  await expect(page.locator("#project article")).toHaveCount(4);
  await expect(page.getByRole("link", { name: "Download résumé" })).toHaveCount(0);
  await page.getByRole("link", { name: "Read case study" }).first().click();
  await expect(page.getByRole("heading", { name: "Quick Reserve", exact: true })).toBeVisible();
  await page.close();
});

for (const width of [320, 768, 1440]) {
  test("renders and hydrates at " + width + "px", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.locator("#contact")).toBeAttached();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    if (width === 320) {
      const menu = page.getByRole("button", { name: "Open menu" });
      await menu.click();
      await expect(page.locator("#mobile-menu a").first()).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(menu).toBeFocused();
    } else {
      const light = page.getByRole("button", { name: "Switch theme to dark mode" });
      await page.emulateMedia({ colorScheme: "light" });
      await page.reload();
      await light.click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    }
    expect(errors).toEqual([]);
  });
}

test("contact form reports mocked delivery and errors", async ({ page }) => {
  test.skip(!process.env.VITE_WEB3FORMS_ACCESS_KEY, "Build and run with a local test key");
  let success = false;
  await page.route("https://api.web3forms.com/submit", route => route.fulfill({ json: { success } }));
  await page.goto("/");
  await page.getByLabel("Name", { exact: true }).fill("Example");
  await page.getByLabel("Email", { exact: true }).fill("example@example.com");
  await page.getByLabel("Message", { exact: true }).fill("Mocked contact submission");
  await page.getByRole("button", { name: /Send message/ }).click();
  await expect(page.getByText("The message could not be sent.", { exact: false })).toBeVisible();
  success = true;
  await page.getByRole("button", { name: /Send message/ }).click();
  await expect(page.getByText("Message sent successfully!", { exact: false }).last()).toBeVisible();
});

test("restores scroll entrances and respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const card = page.locator("#project article").first();
  await expect(card).toHaveCSS("opacity", "0");
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveCSS("opacity", "1");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(card).toHaveCSS("opacity", "1");
});
