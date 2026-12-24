import { test, expect, type Locator } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("home renders the hero and nav with no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });

  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Ask me anything/i, level: 1 })).toBeVisible();
  await expect(page.getByText("Sina Amareh").first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Projects" }).first()).toBeVisible();
  expect(errors).toEqual([]);
});

for (const path of ["/", "/projects", "/projects/scrapegpt", "/privacy"]) {
  test(`${path} has no serious/critical accessibility violations`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      // Dark-theme muted text is an intentional design choice; gate on structural a11y.
      .disableRules(["color-contrast"])
      .analyze();
    const serious = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(serious).toEqual([]);
  });
}

test("navigates from home to a project case study", async ({ page }) => {
  await page.goto("/");
  // The nav's "Projects" scrolls to the #work section; that section's
  // "All projects" button is what opens the full index.
  await page.getByRole("link", { name: "All projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await page
    .getByRole("link", { name: /ScrapeGPT/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/projects\/scrapegpt$/);
  await expect(page.getByRole("heading", { name: "ScrapeGPT", level: 1 })).toBeVisible();
});

// Every nav item targets a home-page section, so none of them should hard-jump.
test("nav 'Projects' scrolls to the work section instead of leaving the page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Projects", exact: true }).first().click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.locator("#work")).toBeInViewport();
});

test("nav 'Home' scrolls back to the top rather than snapping", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Contact", exact: true }).first().click();
  await expect(page).toHaveURL(/#contact$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(100);

  await page.getByRole("link", { name: "Home", exact: true }).first().click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(50);
});

test("workplace agent cards link to their write-ups on /projects", async ({ page }) => {
  await page.goto("/");
  const preview = page.locator("#workplace");
  await expect(preview.getByRole("link", { name: /^Social Research Agent/ })).toBeVisible();
  await expect(preview.getByRole("link", { name: /^Business Intelligence Agents/ })).toBeVisible();
  // The CTA must not collide with Featured's "All projects" button.
  await expect(preview.getByRole("link", { name: "Read the full breakdowns" })).toBeVisible();

  await preview.getByRole("link", { name: /^Social Research Agent/ }).click();
  await expect(page).toHaveURL(/\/projects#social-research-agent$/);
  await expect(page.locator("#social-research-agent")).toBeInViewport();

  const articles = page.locator("#workplace article");
  await expect(articles).toHaveCount(2);
  await expect(articles.first().getByRole("heading", { name: "How it works" })).toBeVisible();
  await expect(articles.nth(1).getByText("Every result can be checked")).toBeVisible();
  // Private code: no repo or source links inside the write-ups.
  await expect(articles.locator("a")).toHaveCount(0);
});

test("How it works wraps beside the sidebar on wide screens and scrolls sideways on phones", async ({
  page,
}) => {
  const clippedSteps = (region: Locator) =>
    region.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return [...el.querySelectorAll("li")].filter((li) => {
        const b = li.getBoundingClientRect();
        return b.left < r.left - 1 || b.right > r.right + 1;
      }).length;
    });

  // lg, the narrowest column beside the sidebar, and a common laptop width.
  for (const width of [1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    // The longest pipeline, one in RTL, and both workplace agents.
    for (const url of ["/projects/rubric-eval", "/fa/projects/scrapegpt", "/projects"]) {
      await page.goto(url);
      const regions = await page.getByRole("region", { name: /^(How it works|مسیر کار)$/ }).all();
      expect(regions.length).toBeGreaterThan(0);
      for (const region of regions) expect(await clippedSteps(region)).toBe(0);
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects/scrapegpt");
  const region = page.getByRole("region", { name: "How it works" });
  expect(await region.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
});

test("PremShop's screens move on their own, stop on pause and lead to the shop", async ({
  page,
}) => {
  await page.goto("/");
  const card = page.locator("#work article").first();
  await card.scrollIntoViewIfNeeded();
  await expect(card.getByRole("link", { name: "Visit the site" })).toHaveAttribute(
    "href",
    "https://premshop.ir",
  );
  const current = card.locator("button[aria-current]");
  const first = await current.getAttribute("aria-label");
  await expect(current).not.toHaveAttribute("aria-label", first!, { timeout: 8000 });
  await card.getByRole("button", { name: "Pause" }).click();
  const paused = await current.getAttribute("aria-label");
  await page.waitForTimeout(4500); // longer than one screen's turn
  await expect(current).toHaveAttribute("aria-label", paused!);
});

test("the old address of RubricEval still works", async ({ page }) => {
  await page.goto("/projects/github-code-review");
  await expect(page).toHaveURL(/\/projects\/rubric-eval$/);
});

test("Persian copy covers workplace agents, image captions, and privacy", async ({ page }) => {
  await page.goto("/fa/projects");
  await expect(page.locator("html")).toHaveAttribute("lang", "fa");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page).toHaveTitle(/پروژه‌ها/);
  await expect(page.getByRole("heading", { name: "ایجنت رصد شبکه‌های اجتماعی" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "ایجنت‌های تحلیل و گزارش‌گیری" })).toBeVisible();
  await expect(page.getByText("حساب‌وکتاب رو کد انجام می‌ده")).toBeVisible();

  await page.goto("/fa/projects/scrapegpt");
  await page
    .getByRole("button", { name: /۹۶ خوراکی از یه صفحه/ })
    .first()
    .click();
  await expect(page.getByText(/۹۶ خوراکی از یه صفحه/).last()).toBeVisible();

  await page.goto("/fa/privacy");
  await expect(page).toHaveTitle(/حریم خصوصی/);
  await expect(
    page.getByRole("heading", { name: "این سایت از بازدیدها چی می‌فهمه؟" }),
  ).toBeVisible();
});
