import AxeBuilder from "@axe-core/playwright";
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

test("mobile navigation closes with Escape and restores trigger focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const openButton = page.getByRole("button", { name: "Open navigation" });
  await openButton.click();
  await page.getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Experience", exact: true }).focus();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open navigation" })).toHaveAttribute("aria-expanded", "false");
  await expect(openButton).toBeFocused();
});

test("theme control switches between light and dark themes", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("portfolio-theme", "light"));
  await page.goto("/");
  const shell = page.locator(".app-shell");
  await expect(shell).not.toHaveClass(/dark-theme/);
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(shell).toHaveClass(/dark-theme/);
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(shell).not.toHaveClass(/dark-theme/);
});

test("theme follows system changes until the visitor chooses a preference", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.addInitScript(() => localStorage.removeItem("portfolio-theme"));
  await page.goto("/");

  const shell = page.locator(".app-shell");
  await expect(shell).toHaveClass(/dark-theme/);
  await expect(page.getByRole("button", { name: "Switch to light theme" })).toHaveAttribute("aria-pressed", "true");

  await page.emulateMedia({ colorScheme: "light" });
  await expect(shell).not.toHaveClass(/dark-theme/);
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(shell).toHaveClass(/dark-theme/);

  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(shell).not.toHaveClass(/dark-theme/);
  await page.emulateMedia({ colorScheme: "light" });
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(shell).not.toHaveClass(/dark-theme/);
  await expect(page.getByRole("button", { name: "Switch to dark theme" })).toHaveAttribute("aria-pressed", "false");
});

test("saved theme takes precedence over the operating-system preference", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.addInitScript(() => localStorage.setItem("portfolio-theme", "light"));
  await page.goto("/");
  await expect(page.locator(".app-shell")).not.toHaveClass(/dark-theme/);
});

test("theme control remains usable when browser storage is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    const unavailable = () => {
      throw new DOMException("Storage access is unavailable", "SecurityError");
    };
    Storage.prototype.getItem = unavailable;
    Storage.prototype.setItem = unavailable;
    Storage.prototype.removeItem = unavailable;
  });
  await page.goto("/");
  const shell = page.locator(".app-shell");
  const themeButton = page.getByRole("button", { name: "Switch to dark theme" });
  await expect(themeButton).toBeVisible();
  await themeButton.click();
  await expect(shell).toHaveClass(/dark-theme/);
});

test("theme preference is retained after reloading the page", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.setItem("portfolio-theme", "light"));
  await page.reload();
  await expect(page.getByRole("button", { name: "Switch to dark theme" })).toBeVisible();
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator(".app-shell")).toHaveClass(/dark-theme/);
  await page.reload();
  await expect(page.locator(".app-shell")).toHaveClass(/dark-theme/);
  await expect(page.getByRole("button", { name: "Switch to light theme" })).toBeVisible();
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

test("production build metadata identifies the source revision", async ({ request }) => {
  const response = await request.get("/build-info.json");
  expect(response.ok()).toBeTruthy();
  const buildInfo = await response.json();
  expect(buildInfo.commit).toMatch(/^(?:[a-f0-9]{40}|local)$/);
  expect(Number.isNaN(Date.parse(buildInfo.builtAt))).toBe(false);
  if (process.env.GITHUB_SHA) {
    expect(buildInfo.commit).toBe(process.env.GITHUB_SHA.toLowerCase());
  }
});

test("résumé PDF is served from the deployed site", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /View résumé/ })).toHaveAttribute("href", "/Saurabh_Sharma.pdf");
  const response = await request.get("/Saurabh_Sharma.pdf");
  expect(response.ok()).toBeTruthy();
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect(Number(response.headers()["content-length"])).toBeGreaterThan(10_000);
});

test("mobile layouts do not introduce horizontal page overflow", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 360, 390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
  }
});

test("accessibility: page has no WCAG A/AA automated violations", async ({ page }) => {
  await page.goto("/");
  const scan = () => new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  let results = await scan();
  expect(results.violations).toEqual([]);

  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  results = await scan();
  expect(results.violations).toEqual([]);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  results = await scan();
  expect(results.violations).toEqual([]);
});

test("SEO metadata, structured data, robots and sitemap are valid", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Senior Software Engineer/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://saurabh11sharma.github.io/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /index/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /Saurabh Sharma/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary");
  const person = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(person["@context"]).toBe("https://schema.org");
  expect(person["@type"]).toBe("Person");
  expect(person.name).toBe("Saurabh Sharma");
  expect(person.sameAs).toContain("https://www.linkedin.com/in/saurabh11sharma/");
  const [robots, sitemap] = await Promise.all([request.get("/robots.txt"), request.get("/sitemap.xml")]);
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain("https://saurabh11sharma.github.io/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain("<loc>https://saurabh11sharma.github.io/</loc>");
});

test("portfolio experience and project links remain internally consistent", async ({ page }) => {
  await page.goto("/");
  const body = await page.locator("body").innerText();
  expect(body).toContain("Dec 2025 – Aug 2026");
  expect(body).toContain("Award Management module");
  expect(body).toContain("Hands-on Engineering & Team Leadership");
  expect(body).not.toContain("Senior Technical Lead");
  expect(body).toContain("Professional Certificate Course in Generative AI and Machine Learning");
  expect(body).not.toContain("Professional certificate · Completed");
  expect(body).toContain("Mar 2024 – Aug 2025");
  expect(body).toContain("Radiant Digital");
  const projectLinks = await page.locator(".project-card a.project-link").evaluateAll(links => links.map(link => link.href));
  expect(projectLinks).toHaveLength(8);
  expect(projectLinks).toContain("https://github.com/Saurabh11Sharma/saas-platform-backend");
  expect(projectLinks).toContain("https://github.com/Saurabh11Sharma/udemy-auto-skip-quiz-article");
  const flagshipCard = page.locator(".project-card").filter({ has: page.getByRole("heading", { name: "SaaS Platform", exact: true }) });
  await expect(flagshipCard).toHaveCount(1);
  await expect(flagshipCard.locator(".project-category")).toHaveText("Flagship · In active development");
  await expect(flagshipCard).toContainText("public authentication, most business workflows and production deployment remain planned.");
  for (const href of projectLinks) {
    expect(new URL(href).protocol).toBe("https:");
    expect(new URL(href).hostname).toBe("github.com");
  }
});

test("homepage response contains meaningful pre-rendered portfolio content", async ({ request }) => {
  const response = await request.get("/");
  expect(response.ok()).toBeTruthy();
  const html = await response.text();
  expect(html).toContain('<main id="main-content"');
  expect(html).toMatch(/<h1[^>]*>[\\s\\S]*?Saurabh Sharma[\\s\\S]*?<\\/h1>/);
  expect(html).toContain("SaaS Platform");
  expect(html).toContain("Award Management module");
  expect(html).toContain("https://github.com/Saurabh11Sharma/saas-platform-backend");
});
