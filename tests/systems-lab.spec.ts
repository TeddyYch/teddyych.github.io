import { expect, test } from "@playwright/test";

test("the portfolio does not expose the archived Systems Lab", async ({ page }) => {
  await page.goto("/#systems-lab");
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.locator("#systems-lab, a[href='#systems-lab']")).toHaveCount(0);
});
