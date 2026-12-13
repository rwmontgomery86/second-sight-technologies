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
    "Second Sight Technologies is a small studio that designs and builds custom websites, web apps and iOS apps for small businesses.",
  url: siteUrl,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@secondsighttechnologies.com",
} as const;
