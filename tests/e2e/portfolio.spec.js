import { expect, test } from "@playwright/test";

test("home page exposes the portfolio identity and key sections", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Saurabh Sharma/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("reliable software");

  for (const section of ["about", "expertise", "projects", "experience", "learning", "contact"]) {
    await expect(page.locator(`#${section}`)).toHaveCount(1);
  }
});

test("desktop navigation reaches the requested section", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator("#projects")).toBeInViewport();
});

test("mobile navigation opens, navigates and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const openButton = page.getByRole("button", { name: "Open navigation" });
  await expect(openButton).toBeVisible();
  await openButton.click();
  await expect(page.getByRole("button", { name: "Close navigation" })).toHaveAttribute("aria-expanded", "true");

  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  await expect(navigation.getByRole("link", { name: "Experience", exact: true })).toBeVisible();
  await navigation.getByRole("link", { name: "Experience", exact: true }).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.getByRole("button", { name: "Open navigation" })).toHaveAttribute("aria-expanded", "false");
});

test("theme control switches between light and dark themes", async ({ page }) => {
  await page.goto("/");
  const shell = page.locator(".app-shell");
  const themeButton = page.getByRole("button", { name: "Switch to dark theme" });
  await expect(shell).not.toHaveClass(/dark-theme/);
  await themeButton.click();
  await expect(shell).toHaveClass(/dark-theme/);
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(shell).not.toHaveClass(/dark-theme/);
});

test("skip link is keyboard accessible and targets main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();
  await skipLink.click();
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.locator("main#main-content")).toBeVisible();
});

test("résumé PDF is served from the deployed site", async ({ page, request }) => {
  await page.goto("/");
  const resumeLink = page.getByRole("link", { name: /View résumé/ });
  await expect(resumeLink).toHaveAttribute("href", "/Saurabh_Sharma.pdf");
  const response = await request.get("/Saurabh_Sharma.pdf");
  expect(response.ok()).toBeTruthy();
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect(Number(response.headers()["content-length"])).toBeGreaterThan(10_000);
});

test("mobile layout does not introduce horizontal page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});
