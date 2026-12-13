import { expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App.jsx";

it("presents the studio, the three selected projects and the inquiry links", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Small business. Big ideas.");
  expect(screen.getByRole("img", { name: /black cat asleep/ })).toBeInTheDocument();
  const rail = within(screen.getByRole("navigation", { name: "Selected work" }));
  const projects = [
    ["PTO Hub", "#work/pto-hub"],
    ["Taylored & Beaded", "#work/taylored-beaded"],
    ["NotifEyes", "#work/notifeyes"],
  ];
  expect(rail.getAllByRole("link")).toHaveLength(projects.length + 1);
  expect(rail.getByRole("link", { name: "Selected work" })).toHaveAttribute("href", "#work");
  for (const [title, href] of projects) {
    expect(rail.getByRole("link", { name: title })).toHaveAttribute("href", href);
    expect(screen.getByRole("heading", { level: 3, name: title })).toBeInTheDocument();
  }
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(projects.length);
  for (const link of screen.getAllByRole("link", { name: "Tell us your idea" })) {
    expect(link).toHaveAttribute("href", "#contact");
  }
});

it("returns keyboard focus to the menu toggle after Escape", async () => {
  const user = userEvent.setup();
  render(<App />);
  const toggle = screen.getByRole("button", { name: "Open menu" });
  await user.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  const menu = within(screen.getByRole("navigation", { name: "Main" }));
  expect(menu.getByRole("link", { name: "Work" })).toHaveAttribute("href", "#work");
  expect(menu.getByRole("link", { name: "About" })).toHaveAttribute("href", "#about");
  expect(menu.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "#contact");
  await user.keyboard("{Escape}");
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(toggle).toHaveFocus();
});
