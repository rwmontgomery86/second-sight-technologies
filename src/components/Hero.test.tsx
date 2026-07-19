import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

vi.mock("motion/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion/react")>();
  return { ...actual, useReducedMotion: () => true };
});

import { Hero } from "@/components/Hero";

describe("Hero", () => {
  it("keeps content visible and disables lens parallax for reduced motion", () => {
    const { container } = render(<Hero />);

    expect(screen.getByRole("heading", { name: /Second Sight\s*Technologies/i })).toBeVisible();
    expect(screen.getByText("Digital products, clearly imagined.")).toBeVisible();
    const visual = container.querySelector(".hero__visual");
    const lens = container.querySelector(".hero-lens");
    const initialStyle = lens?.getAttribute("style");
    fireEvent.pointerMove(visual!, { pointerType: "mouse", clientX: 300, clientY: 200 });
    expect(lens?.getAttribute("style")).toBe(initialStyle);
  });
});
