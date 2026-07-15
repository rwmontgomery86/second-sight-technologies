import { beforeEach, describe, expect, it, vi } from "vitest";

const { verifyTurnstileToken, sendInquiry } = vi.hoisted(() => ({
  verifyTurnstileToken: vi.fn(),
  sendInquiry: vi.fn(),
}));

vi.mock("@/lib/turnstile", () => ({ verifyTurnstileToken }));
vi.mock("@/lib/email", () => ({ sendInquiry }));

import { POST } from "@/app/api/contact/route";

const validPayload = {
  name: "Avery Stone",
  email: "avery@example.com",
  projectType: "web_app",
  budget: "not_sure",
  message: "We need a focused scheduling tool for a small service team.",
  website: "",
  turnstileToken: "test-token",
};

function makeRequest(payload: unknown, idempotencyKey = "stable-key") {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-idempotency-key": idempotencyKey,
    },
    body: JSON.stringify(payload),
  });
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    verifyTurnstileToken.mockReset().mockResolvedValue(true);
    sendInquiry.mockReset().mockResolvedValue({ id: "email-id" });
  });

  it("returns field errors for invalid input", async () => {
    const response = await POST(makeRequest({ ...validPayload, email: "bad" }));
    const body = await response.json();
    expect(response.status).toBe(400);
    expect(body.code).toBe("INVALID_INPUT");
    expect(body.fieldErrors.email).toBeDefined();
  });

  it("rejects the honeypot before external calls", async () => {
    const response = await POST(makeRequest({ ...validPayload, website: "spam" }));
    expect(response.status).toBe(403);
    expect(verifyTurnstileToken).not.toHaveBeenCalled();
    expect(sendInquiry).not.toHaveBeenCalled();
  });

  it("rejects failed Turnstile verification", async () => {
    verifyTurnstileToken.mockResolvedValue(false);
    const response = await POST(makeRequest(validPayload));
    expect(response.status).toBe(403);
    expect(sendInquiry).not.toHaveBeenCalled();
  });

  it("maps email delivery failures to a stable response", async () => {
    sendInquiry.mockRejectedValue(new Error("provider failed"));
    const response = await POST(makeRequest(validPayload));
    const body = await response.json();
    expect(response.status).toBe(502);
    expect(body).toEqual({ ok: false, code: "EMAIL_FAILED" });
  });

  it("sends a validated inquiry with a stable idempotency key", async () => {
    const response = await POST(makeRequest(validPayload, "same-request"));
    expect(response.status).toBe(200);
    expect(sendInquiry).toHaveBeenCalledWith(
      expect.objectContaining({ email: validPayload.email }),
      "inquiry_same-request",
    );
  });
});
