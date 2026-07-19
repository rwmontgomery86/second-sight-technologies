import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "@/components/ContactForm";

describe("ContactForm", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows actionable validation errors and focuses the first invalid field", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: "Send project inquiry" }));

    expect(screen.getByText("Please enter your name")).toBeInTheDocument();
    expect(screen.getByLabelText("Your name")).toHaveFocus();
    expect(screen.getByRole("alert")).toHaveTextContent("details need attention");
  });

  it("renders the success state after a valid inquiry", async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );
    render(<ContactForm />);

    await user.type(screen.getByLabelText("Your name"), "Avery Stone");
    await user.type(screen.getByLabelText("Email address"), "avery@example.com");
    await user.selectOptions(screen.getByLabelText("What are we making?"), "web_app");
    await user.type(
      screen.getByLabelText("Tell us what you can see so far"),
      "We need a focused scheduling tool for a small service team.",
    );
    await user.click(screen.getByRole("button", { name: "Send project inquiry" }));

    expect(await screen.findByText("We can see the beginning.")).toBeInTheDocument();
    expect(screen.getByText(/Your note is on its way/)).toBeInTheDocument();
  });
});
