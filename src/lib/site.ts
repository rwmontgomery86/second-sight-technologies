const fallbackUrl =
  process.env.NODE_ENV === "production"
    ? "https://secondsighttechnologies.com"
    : "http://localhost:3000";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || fallbackUrl).replace(
  /\/+$/,
  "",
);

export const siteConfig = {
  name: "Second Sight Technologies",
  description:
    "Second Sight Technologies designs and builds web apps, iOS apps, internal tools, and focused websites for small businesses.",
  url: siteUrl,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@example.com",
} as const;
