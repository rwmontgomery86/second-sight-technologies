"use client";

import { track } from "@vercel/analytics";

export type AnalyticsEvent =
  | "cta_start_project"
  | "project_focus"
  | "contact_success";

export function trackEvent(
  event: AnalyticsEvent,
  properties?: Record<string, string | number | boolean | null>,
) {
  if (process.env.NEXT_PUBLIC_ENABLE_CUSTOM_ANALYTICS !== "true") return;
  track(event, properties);
}
