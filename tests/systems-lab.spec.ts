import { expect, test } from "@playwright/test";

for (const theme of ["dark", "light"] as const) {
  test("live expense workflow in " + theme + " theme", async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.goto("/#systems-lab");
    const lab = page.locator("#systems-lab");
    await expect.poll(() => page.locator("html").evaluate(el => el.classList.contains("dark"))).toBe(theme === "dark");
    const verdict = lab.locator(".lab-verdict");
    await lab.getByLabel("Scenario preset").selectOption("Lost receipt");
    await expect(verdict).toContainText("Return for receipt");
    await expect(lab.locator(".lab-log li")).toHaveCount(2);
    await lab.getByRole("button", { name: /Check authority/ }).press("Enter");
    await expect(lab.locator(".lab-detail")).toContainText("An earlier rule ended");
    await lab.getByLabel("Receipt attached").check();
    await expect(verdict).toContainText("Manager review");
    await lab.getByRole("tab", { name: "Workflow" }).press("ArrowRight");
    await lab.getByLabel("Finance review from").fill("240");
    await expect(verdict).toContainText("Finance review");
    await lab.getByRole("tab", { name: "JSON" }).click();
    const payload = JSON.parse(await lab.locator("pre").last().innerText());
    expect(payload.outcome).toBe("finance");
    await lab.getByLabel("Claim amount").fill("-1");
    await expect(verdict).toContainText("Fix input");
    await expect(lab.getByLabel("Claim amount")).toHaveAttribute("aria-invalid", "true");
    await lab.getByRole("tab", { name: "Test cases" }).click();
    await lab.getByRole("button", { name: "Run tests" }).click();
    await expect(lab.getByText("17 / 17 passed")).toBeVisible();
    await lab.getByRole("button", { name: "Replay execution" }).click();
    await expect(lab.locator(".lab-step[data-state=triggered]")).toContainText("Validate inputs");
    await lab.getByRole("button", { name: "Reset lab" }).click();
    await expect(verdict).toContainText("Manager review");
    await expect(lab.getByLabel("Claim amount")).toHaveValue("680");
    await lab.getByRole("tab", { name: "Business rules" }).click();
    await expect(lab.getByLabel("Finance review from")).toHaveValue("2000");
  });
}

test.describe("touch workflow", () => {
  test.use({ hasTouch: true, viewport: { width: 375, height: 812 }, reducedMotion: "reduce" });
  test("touch selection, inspection and reduced motion on a phone", async ({ page }) => {
    await page.goto("/#systems-lab");
    const lab = page.locator("#systems-lab");
    await lab.getByLabel("Policy exception", { exact: true }).tap();
    await expect(lab.locator(".lab-verdict")).toContainText("Exception review");
    await lab.getByRole("button", { name: /Check evidence/ }).tap();
    await expect(lab.locator(".lab-detail")).toContainText("Supporting receipt supplied.");
    await expect(lab.locator(".lab-wire").first()).toHaveCSS("animation-name", "none");
    for (const tab of ["Business rules", "JSON", "Acceptance criteria", "Test cases", "Workflow"]) {
      await lab.getByRole("tab", { name: tab, exact: true }).tap();
      await expect(lab.getByRole("tabpanel")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  });
});
