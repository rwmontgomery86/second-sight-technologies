import { describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProjectShowcase } from "@/components/ProjectShowcase";

describe("ProjectShowcase", () => {
  it("updates the active project preview with a button interaction", async () => {
    const user = userEvent.setup();
    const { container } = render(<ProjectShowcase />);

    const ptoButton = screen.getByRole("button", {
      name: /02\s*PTO Hub\s*Workforce operations\s*Web application/i,
    });
    await user.click(ptoButton);

    expect(ptoButton).toHaveAttribute("aria-pressed", "true");
    const activePreview = container.querySelector("#active-project-preview");
    await waitFor(() => {
      expect(activePreview).toHaveTextContent("PTO Hub");
      expect(activePreview).toHaveTextContent("Schedules, time, and PTO in one dependable workspace.");
    });
  });
});
