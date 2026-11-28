import { expect, test } from "@playwright/test";

test.describe("public smoke", () => {
  test("home loads with brand signal", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByText(/InternMatch/i).first()).toBeVisible();
  });

  test("opportunities page renders a controlled shell", async ({ page }) => {
    const response = await page.goto("/opportunities");
    expect(response?.status()).toBeLessThan(500);
    await expect(page.locator("body")).toBeVisible();
  });

  test("companies page renders a controlled shell", async ({ page }) => {
    const response = await page.goto("/companies");
    expect(response?.status()).toBeLessThan(500);
    await expect(page.locator("body")).toBeVisible();
  });

  test("login form has email and password fields", async ({ page }) => {
    await page.goto("/auth/login");
    await expect(page.locator('input[type="email"], input[name="email"]').first()).toBeVisible();
    await expect(
      page.locator('input[type="password"], input[name="password"]').first(),
    ).toBeVisible();
  });

  test("dashboard without session redirects to login", async ({ page }) => {
    await page.goto("/dashboard/intern");
    await expect(page).toHaveURL(/\/auth\/login/);
    const url = new URL(page.url());
    expect(url.searchParams.get("next")).toContain("/dashboard/intern");
  });
});
