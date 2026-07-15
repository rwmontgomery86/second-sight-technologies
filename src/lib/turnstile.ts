type TurnstileResponse = {
  success: boolean;
  hostname?: string;
  "error-codes"?: string[];
};

export async function verifyTurnstileToken(token: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (process.env.NODE_ENV !== "production" && !secret) {
    return true;
  }

  if (!secret || !token) {
    return false;
  }

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret, response: token }),
        signal: AbortSignal.timeout(10_000),
      },
    );

    if (!response.ok) return false;

    const result = (await response.json()) as TurnstileResponse;
    return result.success;
  } catch {
    return false;
  }
}
