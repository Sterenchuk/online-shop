import { test, expect } from "@playwright/test";

test("shop page renders the catalog without crashing", async ({ page }) => {
  await page.goto("/shop");

  await expect(
    page.getByText(/Loading\.\.\.|No products found|\$/).first(),
  ).toBeVisible({ timeout: 15000 });
});

test("auth pages render their forms", async ({ page }) => {
  await page.goto("/auth/login");
  await expect(page.getByRole("heading")).toBeVisible();

  await page.goto("/auth/register");
  await expect(page.getByRole("heading")).toBeVisible();
});
