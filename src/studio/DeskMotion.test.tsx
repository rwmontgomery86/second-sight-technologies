import { afterEach, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App.jsx";

const matchMedia = window.matchMedia;
afterEach(() => {
  window.matchMedia = matchMedia;
});

it("keeps the original desk accessible and the animated layer decorative", () => {
  const { container } = render(<App />);
  const desk = screen.getByRole("img", {
    name: "A reading lamp, an open laptop, a steaming red mug and a black cat asleep on two books.",
  });
  expect(desk).toHaveAttribute("src", "/images/desk.webp");
  expect(container.querySelector(".drawing canvas")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  expect(
    screen.getByRole("button", { name: "Pause animation" }),
  ).toBeInTheDocument();
});

it("shows the selected project on the laptop with a pointer or keyboard", async () => {
  const user = userEvent.setup();
  const { container } = render(<App />);
  const rail = within(
    screen.getByRole("navigation", { name: "Selected work" }),
  );
  const preview = () => container.querySelector(".drawing .screen.visible");
  const map = rail.getByRole("link", { name: "NotifEyes" });
  await user.hover(map);
  expect(preview()).toHaveAttribute("src", "/images/notifeyes.webp");
  await user.unhover(map);
  expect(preview()).toBeNull();

  rail.getByRole("link", { name: "Selected work" }).focus();
  await user.tab();
  expect(rail.getByRole("link", { name: "PTO Hub" })).toHaveFocus();
  expect(preview()).toHaveAttribute("src", "/images/pto.webp");
  await user.tab({ shift: true });
  expect(preview()).toBeNull();
});

it("respects reduced motion on arrival and lets the visitor play and pause", async () => {
  window.matchMedia = (query) => ({
    ...matchMedia(query),
    matches: query === "(prefers-reduced-motion: reduce)",
  });
  const user = userEvent.setup();
  render(<App />);
  const play = screen.getByRole("button", { name: "Play animation" });
  await user.click(play);
  expect(screen.getByRole("button", { name: "Pause animation" })).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(screen.getByRole("button", { name: "Play animation" })).toHaveFocus();
});
