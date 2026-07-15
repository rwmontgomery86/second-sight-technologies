import { NextResponse } from "next/server";
import {
  contactSchema,
  toFieldErrors,
  type ContactResponse,
} from "@/lib/contact";
import { sendInquiry } from "@/lib/email";
import { verifyTurnstileToken } from "@/lib/turnstile";

function json(body: ContactResponse, status: number) {
  return NextResponse.json(body, { status });
}

export async function POST(request: Request) {
  let input: unknown;

  try {
    input = await request.json();
  } catch {
    return json(
      {
        ok: false,
        code: "INVALID_INPUT",
        fieldErrors: { message: ["The inquiry could not be read. Please try again."] },
      },
      400,
    );
  }

  if (
    typeof input === "object" &&
    input !== null &&
    "website" in input &&
    typeof input.website === "string" &&
    input.website.length > 0
  ) {
    return json({ ok: false, code: "SPAM_BLOCKED" }, 403);
  }

  const parsed = contactSchema.safeParse(input);

  if (!parsed.success) {
    return json(
      {
        ok: false,
        code: "INVALID_INPUT",
        fieldErrors: toFieldErrors(parsed.error),
      },
      400,
    );
  }

  const verified = await verifyTurnstileToken(parsed.data.turnstileToken);
  if (!verified) {
    return json({ ok: false, code: "SPAM_BLOCKED" }, 403);
  }

  const requestedKey = request.headers.get("x-idempotency-key");
  const idempotencyKey =
    requestedKey && /^[a-zA-Z0-9_-]{1,200}$/.test(requestedKey)
      ? `inquiry_${requestedKey}`
      : `inquiry_${crypto.randomUUID()}`;

  try {
    await sendInquiry(parsed.data, idempotencyKey);
    return json({ ok: true }, 200);
  } catch {
    return json({ ok: false, code: "EMAIL_FAILED" }, 502);
  }
}
