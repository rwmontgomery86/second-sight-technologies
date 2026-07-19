import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact";

const validPayload = {
  name: "Avery Stone",
  email: "avery@example.com",
  projectType: "web_app",
  budget: "5k_15k",
  message: "We need a focused scheduling tool for a small service team.",
  website: "",
  turnstileToken: "test-token",
};

describe("contactSchema", () => {
  it("accepts a complete inquiry", () => {
    expect(contactSchema.safeParse(validPayload).success).toBe(true);
  });

  it("turns an empty optional budget into undefined", () => {
    const result = contactSchema.parse({ ...validPayload, budget: "" });
    expect(result.budget).toBeUndefined();
  });

  it("enforces name, email, and message boundaries", () => {
    const result = contactSchema.safeParse({
      ...validPayload,
      name: "A",
      email: "not-an-email",
      message: "Too short",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      expect(errors.name).toBeDefined();
      expect(errors.email).toBeDefined();
      expect(errors.message).toBeDefined();
    }
  });

  it("rejects a filled honeypot", () => {
    expect(
      contactSchema.safeParse({ ...validPayload, website: "https://spam.invalid" }).success,
    ).toBe(false);
  });
});
