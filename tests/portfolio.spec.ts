import { expect, test } from "@playwright/test";

test("desktop interactions survive navigation and theme changes", async ({ page }) => {
  await page.goto("/");
  const root = page.locator("html");
  const initialDark = await root.evaluate(el => el.classList.contains("dark"));
  await page.getByRole("button", { name: "Toggle theme" }).click();
  await page.reload();
  await expect.poll(() => root.evaluate(el => el.classList.contains("dark"))).toBe(!initialDark);

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Teddy Yiu");
  const desk = page.getByRole("complementary", { name: /From a messy request/ });
  await expect(desk).toContainText("Separate editing from approval.");
  await desk.getByRole("button", { name: "Lift the request" }).press("Enter");
  await expect(desk.getByRole("button", { name: "Lift the decision" })).toBeFocused();
  await desk.getByRole("button", { name: "Test the approval" }).click();
  await expect(desk).toContainText("The old version stays live until a reviewer approves.");
  await expect(desk.getByRole("link", { name: "Explore my projects" })).toHaveAttribute("href", "#selected-work");
  await page.mouse.move(220, 180);
  await expect(page.locator(".pointer-events-none.fixed").first()).toHaveAttribute("style", /--x:/);
  await expect(page.locator(".capability-reel__ribbon")).toHaveCount(2);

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
  await expect(page.locator("#interactive-identity")).toBeHidden();
  await expect(page.locator(".capability-reel__ribbon--primary")).toHaveCSS("transform", "none");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("hero ribbons and desk respond to the mouse and reset without motion on request", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("#home");
  const first = hero.locator(".capability-reel__ribbon--primary");
  const second = hero.locator(".capability-reel__ribbon--secondary");
  const desk = hero.locator(".hero-parallax-visual");
  const transform = (selector: typeof first) => selector.evaluate(el => getComputedStyle(el).transform);
  await expect(hero.getByRole("listitem")).toHaveCount(10);
  expect(await first.evaluate(el => getComputedStyle(el).backgroundColor))
    .not.toBe(await second.evaluate(el => getComputedStyle(el).backgroundColor));
  const baseline = await Promise.all([transform(first), transform(second), transform(desk)]);

  await page.mouse.move(1300, 250);
  await expect.poll(() => transform(first)).not.toBe(baseline[0]);
  await expect.poll(() => transform(second)).not.toBe(baseline[1]);
  await expect.poll(() => transform(desk)).not.toBe(baseline[2]);

  await page.mouse.move(20, 20);
  await expect.poll(() => transform(first)).toBe(baseline[0]);
  await expect.poll(() => transform(second)).toBe(baseline[1]);
  await expect.poll(() => transform(desk)).toBe(baseline[2]);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.mouse.move(1300, 250);
  await expect(desk).toHaveCSS("transform", "none");
  await expect(first).toHaveCSS("transform", baseline[0]);
  await expect(second).toHaveCSS("transform", baseline[1]);
  await expect(hero).not.toHaveAttribute("style", /--hero-pointer/);
});

test("full-width ribbons loop in opposite directions without a pause button", async ({ page }) => {
  await page.goto("/");
  const reel = page.getByRole("region", { name: "Professional focus" });
  const tracks = reel.locator(".capability-reel__track");
  await expect(tracks.first()).toHaveCSS("animation-iteration-count", "infinite");
  await expect(tracks.nth(1)).toHaveCSS("animation-direction", "reverse");
  for (const ribbon of await reel.locator(".capability-reel__ribbon").all()) {
    const rect = await ribbon.boundingBox();
    expect(rect?.x).toBeLessThanOrEqual(0);
    expect(rect!.x + rect!.width).toBeGreaterThanOrEqual(1440);
  }
  await expect(reel.getByRole("button")).toHaveCount(0);
  await expect(tracks.first()).toHaveCSS("animation-play-state", "running");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(tracks.first()).toBeHidden();
  await expect(reel.getByRole("button")).toBeHidden();
});

test("the request sheet can be lifted with a mouse or tapped, and ribbons rotate as well as move", async ({ page, browser }) => {
  await page.goto("/");
  const paper = page.getByRole("button", { name: "Lift the request" });
  const bounds = (await paper.boundingBox())!;
  const x = bounds.x + bounds.width * 0.71;
  const y = bounds.y + bounds.height * 0.73;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 32, y - 82, { steps: 10 });
  await expect(page.locator(".decision-desk__artifacts")).toHaveAttribute("style", /--lift-progress/);
  await page.mouse.up();
  await expect(page.getByRole("button", { name: "Lift the decision" })).toBeVisible();
  await expect(page.locator(".decision-desk__underlay")).toHaveAttribute("aria-hidden", "false");
  await expect(page.getByText("A draft should never overwrite the live record.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Start the case again" })).toHaveCount(0);

  const upper = page.locator(".capability-reel__ribbon--primary");
  const angle = () => upper.evaluate(el => new DOMMatrixReadOnly(getComputedStyle(el).transform).b);
  await page.mouse.move(100, 300);
  const restAngle = await upper.evaluate(el => parseFloat(getComputedStyle(el).getPropertyValue("--ribbon-angle")));
  const target = (restAngle + (100 / 1440 * 2 - 1) * 0.33) * Math.PI / 180;
  await expect.poll(async () => Math.abs(await angle() - target)).toBeLessThan(0.002);
  const left = await angle();
  await page.mouse.move(1320, 320);
  await expect.poll(angle).toBeGreaterThan(left + 0.007);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  const mobile = await phone.newPage();
  await mobile.goto("/");
  await mobile.getByRole("button", { name: "Lift the request" }).tap();
  await expect(mobile.getByRole("button", { name: "Lift the decision" })).toBeVisible();
  expect(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await phone.close();
});

test("desktop first screen ends with ribbons and the project board starts below the fold", async ({ page }) => {
  for (const viewport of [{ width: 1207, height: 800 }, { width: 1440, height: 900 }, { width: 1882, height: 902 }, { width: 1920, height: 1080 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const hero = page.locator("#home");
    await expect(hero).not.toContainText("job ads");
    await page.evaluate(() => document.fonts.ready);
    const bounds = await hero.evaluate(element => {
      const content = element.querySelector(".hero-layout")!.getBoundingClientRect();
      const upper = element.querySelector(".capability-reel__ribbon--primary")! as HTMLElement;
      const ribbon = upper.getBoundingClientRect();
      const next = document.querySelector(".selected-work")!.getBoundingClientRect();
      return { gap: ribbon.top + (ribbon.height - upper.offsetHeight) / 2 - content.bottom, next: next.top, heroEnd: element.getBoundingClientRect().bottom };
    });
    expect(bounds.gap).toBeGreaterThanOrEqual(20);
    expect(bounds.gap).toBeLessThanOrEqual(72);
    expect(bounds.next).toBeGreaterThanOrEqual(viewport.height - .5);
    expect(bounds.heroEnd).toBeLessThanOrEqual(viewport.height + 18);
    await expect(page.getByRole("heading", { name: "Selected work" })).not.toBeInViewport();
  }
});

test("selected work shows exactly three cases and each row goes to its existing section", async ({ page, browser }) => {
  await page.goto("/");
  const board = page.getByRole("navigation", { name: "Selected work" });
  const links = board.getByRole("link");
  await expect(links).toHaveCount(3);
  await board.scrollIntoViewIfNeeded();
  await expect(board).toHaveAttribute("data-in-view", "");
  for (const [i, hash] of ["#like-magazine", "#product", "#stock-monitor"].entries()) {
    const row = links.nth(i);
    await expect(row).toHaveAttribute("href", hash);
    await row.press("Enter");
    await expect(page).toHaveURL(new RegExp(hash + "$"));
    await expect(page.locator(hash).getByRole("heading").first()).toBeInViewport();
  }
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: "reduce" });
  const mobile = await phone.newPage();
  await mobile.goto("/");
  const mobileBoard = mobile.getByRole("navigation", { name: "Selected work" });
  await mobileBoard.scrollIntoViewIfNeeded();
  await expect(mobileBoard.locator(".selected-work__flap").first()).toBeHidden();
  await mobileBoard.getByRole("link", { name: /stock thesis monitor/i }).tap();
  await expect(mobile).toHaveURL(/#stock-monitor$/);
  expect(await mobile.evaluate(() => innerWidth === document.documentElement.scrollWidth)).toBe(true);
  await phone.close();
});

test("all selected work jumps land below the sticky header across layout breakpoints", async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto("/");
  const board = page.getByRole("navigation", { name: "Selected work" });
  const cases = [
    { name: /^Like Magazine/, hash: "like-magazine", title: "like-title" },
    { name: /^MINGTO HK/, hash: "product", title: "product-title" },
    { name: /^Stock Thesis Monitor/, hash: "stock-monitor", title: "stock-project-title" },
  ];
  for (const width of [320, 390, 639, 640, 767, 768, 899, 900, 1023, 1024, 1149, 1150, 1279, 1280, 1535, 1536, 1885, 2100]) {
    await page.setViewportSize({ width, height: width < 768 ? 670 : 900 });
    for (const project of cases) {
      await board.getByRole("link", { name: project.name }).click();
      expect(new URL(page.url()).hash).toBe("#" + project.hash);
      const title = page.locator("#" + project.title);
      await expect(title).toBeFocused();
      const geometry = await title.evaluate(el => ({
        headerBottom: document.querySelector("body header.sticky")!.getBoundingClientRect().bottom,
        titleTop: el.getBoundingClientRect().top,
        titleBottom: el.getBoundingClientRect().bottom,
        viewportHeight: window.innerHeight,
      }));
      const clearance = geometry.titleTop - geometry.headerBottom;
      expect(clearance, `${project.hash} at ${width}px`).toBeGreaterThanOrEqual(12);
      expect(clearance, `${project.hash} at ${width}px`).toBeLessThanOrEqual(65);
      expect(geometry.titleBottom).toBeLessThan(geometry.viewportHeight);
    }
  }
});

test("the board flips to new contributions with an early first flip and 3.6-second cadence without changing project names", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const board = page.getByRole("navigation", { name: "Selected work" });
  const current = board.locator(".selected-work__current").first();
  await expect(board).not.toHaveAttribute("data-in-view", "");
  await page.clock.runFor(6100);
  await expect(board).toHaveAttribute("data-cycle", "0");
  await board.scrollIntoViewIfNeeded();
  await expect(board).toHaveAttribute("data-in-view", "");

  await page.clock.runFor(1000);
  await expect(current).toHaveText("Rebuild publishing flows");
  await page.clock.runFor(750);
  await expect(current).toHaveText("Coordinate domain switch");
  await expect(board.locator(".selected-work__flap--top").first()).toHaveText("Rebuild publishing flows");
  await expect(board.locator(".selected-work__name").first()).toHaveText("Like Magazine");
  await page.clock.runFor(3000);
  await expect(current).toHaveText("Coordinate domain switch");
  await page.clock.runFor(700);
  await expect(current).toHaveText("Test digital checkout");
  await page.clock.runFor(3600);
  await expect(current).toHaveText("Rebuild publishing flows");

  await board.getByRole("button", { name: "Pause board" }).click();
  await page.clock.runFor(6500);
  await expect(board).toHaveAttribute("data-cycle", "3");
  await board.getByRole("button", { name: "Resume board" }).click();
  await page.getByRole("heading", { level: 1 }).scrollIntoViewIfNeeded();
  await expect(board).not.toHaveAttribute("data-in-view", "");
  await page.clock.runFor(6500);
  await expect(board).toHaveAttribute("data-cycle", "3");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(board.getByRole("button", { name: "Pause board" })).toHaveCount(0);
  await expect(board.locator(".selected-work__flap")).toHaveCount(0);
});

test("the warm paper moves first and the note settles without becoming square", async ({ page }) => {
  await page.goto("/");
  const deck = page.locator(".decision-desk__artifacts");
  const note = page.getByRole("article", { name: "Decision note" });
  const paper = page.getByRole("button", { name: "Lift the request" });
  const angle = () => note.evaluate(el => new DOMMatrixReadOnly(getComputedStyle(el).transform).b);
  const initial = await angle();
  await paper.click();
  await expect(deck).toHaveAttribute("data-lifting", "forward");
  await expect(deck).toHaveAttribute("data-page", "0");
  const first = await angle();
  expect(Math.abs(first - initial)).toBeLessThan(.004);
  await expect(deck).toHaveAttribute("data-page", "1");
  const final = await angle();
  expect(final).toBeGreaterThan(initial + .009);
  expect(final).toBeLessThan(-.007);
  await expect(page.getByText("A draft should never overwrite the live record.")).toBeVisible();
});

test("the original contact actions reveal once and the footer link returns to the top", async ({ page }) => {
  await page.goto("/");
  const contact = page.locator("#contact");
  const panel = contact.locator(".contact-panel");
  await expect(panel).not.toHaveAttribute("data-revealed", "");
  await page.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(panel).toHaveAttribute("data-revealed", "");
  for (const name of ["Email", "GitHub", "LinkedIn"]) {
    await expect(contact.getByRole("link", { name, exact: true })).toBeVisible();
  }
  await page.getByRole("link", { name: "Back to top", exact: true }).press("Enter");
  await expect(page).toHaveURL(/#top$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(2);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(panel.locator("div").first()).toHaveCSS("animation-name", "none");
});

test("touch layouts hide the monogram and move both angled ribbons", async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, isMobile: true });
  await page.goto("/");
  for (const [width, height] of [[390, 844], [844, 390], [768, 1024]]) {
    await page.setViewportSize({ width, height });
    await expect(page.locator("#interactive-identity")).toBeHidden();
    const ribbons = page.locator(".capability-reel__ribbon");
    await expect(ribbons).toHaveCount(2);
    for (const ribbon of await ribbons.all()) {
      await expect(ribbon).not.toHaveCSS("transform", "none");
      const track = ribbon.locator(".capability-reel__track");
      await expect(track).toBeVisible();
      const start = await track.evaluate(el => getComputedStyle(el).transform);
      await expect.poll(() => track.evaluate(el => getComputedStyle(el).transform)).not.toBe(start);
    }
  }
  await page.close();
});
