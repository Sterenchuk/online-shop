import { test, expect } from "@playwright/test";

test("landing page shows hero and nav links for a guest", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /shop with/i }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Shop", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Get started" }),
  ).toBeVisible();
});

test("landing page links to login and register", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/auth\/login/);

  await page.goto("/");
  await page.getByRole("button", { name: "Get started" }).click();
  await expect(page).toHaveURL(/\/auth\/register/);
});
