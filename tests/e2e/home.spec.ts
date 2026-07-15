import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("homepage navigation and project work are available", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Second Sight Technologies/i })).toBeVisible();
  await page.getByRole("link", { name: "Selected work" }).click();
  await expect(page.getByRole("heading", { name: "Useful software, in focus." })).toBeVisible();
  await expect(page.getByRole("button", { name: /LensLoop/ })).toBeVisible();
});

test("contact inquiry reaches the success state", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByLabel("Your name").fill("Avery Stone");
  await page.getByLabel("Email address").fill("avery@example.com");
  await page.getByLabel("What are we making?").selectOption("web_app");
  await page
    .getByLabel("Tell us what you can see so far")
    .fill("We need a focused scheduling tool for a small service team.");
  await page.getByRole("button", { name: "Send project inquiry" }).click();
  await expect(page.getByRole("heading", { name: "We can see the beginning." })).toBeVisible();
});

test("mobile navigation opens without hiding the primary action", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile-specific navigation check");
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const mobileNavigation = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(mobileNavigation).toBeVisible();
  await expect(mobileNavigation.getByRole("link", { name: "Start a project", exact: true })).toBeVisible();
});

test("homepage has no serious automated accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page })
    .disableRules(["color-contrast"])
    .analyze();
  expect(results.violations.filter((violation) => violation.impact === "serious" || violation.impact === "critical")).toEqual([]);
});
