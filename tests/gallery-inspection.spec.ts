import { expect, test } from "@playwright/test";

test("inspect real MINGTO screens on a phone and return to the selected view", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "light" });
  await page.goto("/#product");
  const section = page.getByRole("region", { name: /MINGTO HK/ }).first();
  await section.getByRole("button", { name: /Temple/ }).click();
  const inspect = section.getByRole("button", { name: /Inspect screenshot/ });
  await inspect.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const image = dialog.getByRole("img");
  await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBe(1894);
  await dialog.getByRole("button", { name: "Actual size" }).click();
  await expect(image).toHaveCSS("width", "1894px");
  await page.keyboard.press("Escape");
  await expect(inspect).toBeFocused();
  await expect(section.getByRole("button", { name: /Temple/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("BSc in Computer Science", { exact: true })).toBeVisible();
});
