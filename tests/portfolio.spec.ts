import { expect, test } from "@playwright/test";

test("desktop interactions survive navigation and theme changes", async ({ page }) => {
  await page.goto("/");
  const root = page.locator("html");
  const initialDark = await root.evaluate(el => el.classList.contains("dark"));
  await page.getByRole("button", { name: "Toggle theme" }).click();
  await page.reload();
  await expect.poll(() => root.evaluate(el => el.classList.contains("dark"))).toBe(!initialDark);

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Teddy Yiu");
  await expect(page.getByRole("button", { name: "Systems sketch" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Accounting notes" }).focus();
  await expect(page.locator("#desk-detail")).toContainText("accounting logic into Python");
  await page.getByRole("button", { name: "Interface prototype" }).hover();
  await expect(page.getByRole("link", { name: "Explore MINGTO HK" })).toHaveAttribute("href", "#product");
  await page.mouse.move(220, 180);
  await expect(page.locator(".pointer-events-none.fixed").first()).toHaveAttribute("style", /--x:/);
  await expect(page.locator(".capability-reel__track")).toHaveCSS("animation-name", "reel-loop");

  for (const gallery of await page.locator(".kinetic-gallery").all()) {
    const views = gallery.locator(".kinetic-gallery__tabs button");
    await views.nth(1).click();
    await expect(views.nth(1)).toHaveAttribute("aria-pressed", "true");
    const viewport = gallery.locator(".kinetic-gallery__viewport");
    await viewport.press("ArrowRight");
    await expect(views.nth(2)).toHaveAttribute("aria-pressed", "true");
    await gallery.getByRole("button", { name: /^Previous/ }).click();
    await expect(views.nth(1)).toHaveAttribute("aria-pressed", "true");
    await viewport.scrollIntoViewIfNeeded();
    const box = (await viewport.boundingBox())!;
    const y = box.y + box.height / 2;
    await page.mouse.move(box.x + box.width * 0.85, y);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.15, y, { steps: 20 });
    await page.mouse.up();
    await expect(views.nth(1)).toHaveAttribute("aria-pressed", "false");
  }
  await page.locator(".ty-visual").scrollIntoViewIfNeeded();
  await expect(page.locator(".ty-canvas canvas")).toBeVisible();
  await page.getByRole("button", { name: /Backend & Data/ }).click();
  await expect(page.locator("#desktop-skill-core h3")).toHaveText("Backend & Data");
});

test("positioning, progression and project evidence are reachable", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Business System Analyst/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Teddy Yiu");
  await page.getByRole("link", { name: "Current work" }).click();
  await expect(page).toHaveURL(/#recruit-hk$/);
  const employer = page.locator("#recruit-hk");
  await expect(employer).toContainText("December 2026 – Present");
  await expect(employer).toContainText("September 2026 – November 2026");
  await expect(employer.locator("#recruit-case-study li")).toHaveCount(6);
  await expect(employer).toContainText("Under validation");
  await page.getByRole("button", { name: /Backend & Data/ }).click();
  await page.locator("#desktop-skill-core").getByRole("link", { name: "Stock Thesis Monitor" }).click();
  await expect(page).toHaveURL(/#stock-monitor$/);
  await expect(page.locator("#stock-monitor h2")).toBeInViewport();
});

test("desktop resizing keeps the same live monogram below the former breakpoint", async ({ page }) => {
  await page.goto("/#interactive-identity");
  const canvas = page.locator(".ty-canvas canvas");
  await expect(canvas).toBeVisible();
  const original = await canvas.elementHandle();
  for (const width of [2880, 768, 767, 640, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await canvas.scrollIntoViewIfNeeded();
    expect(await canvas.evaluate((node, first) => node === first, original)).toBe(true);
    if (width === 640) {
      const bounds = (await canvas.boundingBox())!;
      const y = bounds.y + bounds.height / 2;
      await page.mouse.move(bounds.x + bounds.width * 0.2, y);
      const left = await canvas.screenshot();
      await page.mouse.move(bounds.x + bounds.width * 0.8, y);
      await expect.poll(async () => (await canvas.screenshot()).equals(left)).toBe(false);
    }
  }
  const controls = page.getByRole("group", { name: "Interactive TY monogram" });
  await controls.focus();
  const beforeKey = await canvas.screenshot();
  await controls.press("ArrowLeft");
  await expect.poll(async () => (await canvas.screenshot()).equals(beforeKey)).toBe(false);
  await controls.press("Home");
  await expect(controls).toBeFocused();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".ty-fallback")).toBeVisible();
});

test("mobile navigation, inline evidence and reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Skills" }).click();
  await expect(page).toHaveURL(/#skills$/);
  await expect(page.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");
  await page.getByRole("button", { name: /Security Operations/ }).press("Enter");
  await expect(page.locator(".skill-tree__mobile .skill-tree-card__inline-detail")).toContainText("HKT");
  await expect(page.locator(".ty-fallback")).toBeVisible();
  await expect(page.locator(".capability-reel__track")).toHaveCSS("animation-name", "none");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
