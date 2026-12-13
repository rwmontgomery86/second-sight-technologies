import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("the portfolio links cycle through the three studio projects", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Small business. Big ideas.");
  const rail = page.getByRole("navigation", { name: "Selected work" });
  await rail.getByRole("link", { name: "Selected work" }).click();
  await expect(page).toHaveURL(/#work$/);
  const work = page.getByRole("region", { name: /Our work/ });
  await expect(work.getByRole("heading", { level: 3 })).toHaveText([
    "PTO Hub",
    "Taylored & Beaded",
    "NotifEyes",
  ]);

  const opener = work.getByRole("link", { name: /PTO Hub/ });
  await opener.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveAccessibleName(/PTO Hub/);
  for (const project of ["Taylored & Beaded", "NotifEyes", "PTO Hub"]) {
    await dialog.getByRole("link", { name: "Next project, " + project }).click();
    await expect(dialog.getByRole("heading", { level: 2 })).toHaveText(project + ".");
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(page).toHaveURL(/#work$/);
});

test("the inquiry validates, prepares an email draft and supports editing", async ({ page }) => {
  await page.goto("/#contact");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveAccessibleName(/Tell us your idea/);
  const review = dialog.getByRole("button", { name: "Review inquiry" });
  const name = dialog.getByRole("textbox", { name: "Your name", exact: true });
  await review.click();
  await expect(name).toBeFocused();
  await expect(name).toHaveAccessibleDescription("Enter your name.");
  const notes = "We need a scheduling tool for shifts & leave.";
  const message = dialog.getByRole("textbox", { name: "Tell us a little about it" });
  await name.fill("Avery Stone");
  await dialog.getByRole("textbox", { name: "Email address" }).fill("avery@example.com");
  await dialog.getByRole("combobox", { name: "What do you need?" }).selectOption("web_app");
  await message.fill(notes);
  await review.click();
  await expect(dialog).toHaveAccessibleName(/Your project brief/);
  const draft = dialog.getByRole("link", { name: "Open email app" });
  await expect(draft).toBeVisible();
  const url = new URL((await draft.getAttribute("href"))!);
  expect(url.protocol).toBe("mailto:");
  expect(url.pathname).toBe("contact@secondsighttechnologies.com");
  expect(url.searchParams.get("subject")).toContain("Web app");
  expect(url.searchParams.get("body")).toContain(notes);
  expect(url.searchParams.get("body")).toContain("avery@example.com");
  await dialog.getByRole("button", { name: "Edit" }).click();
  await expect(message).toHaveValue(notes);
});

test("mobile navigation opens Contact and restores focus after close", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile-specific navigation check");
  await page.goto("/");
  const openMenu = page.getByRole("button", { name: "Open menu" });
  await openMenu.click();
  const mobileNavigation = page.getByRole("navigation", { name: "Main" });
  await expect(mobileNavigation).toBeVisible();
  await mobileNavigation.getByRole("link", { name: "Contact" }).click();
  const dialog = page.getByRole("dialog", { name: /Tell us your idea/ });
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
  await expect(openMenu).toBeFocused();
});

test("homepage has no serious automated accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page })
    .disableRules(["color-contrast"])
    .analyze();
  expect(results.violations.filter((violation) => violation.impact === "serious" || violation.impact === "critical")).toEqual([]);
});
