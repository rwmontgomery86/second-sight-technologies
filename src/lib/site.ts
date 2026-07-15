const fallbackUrl = "http://localhost:3000";

export const siteConfig = {
  name: "Second Sight Technologies",
  description:
    "Second Sight Technologies designs and builds web apps, iOS apps, internal tools, and focused websites for small businesses.",
  url: process.env.NEXT_PUBLIC_SITE_URL || fallbackUrl,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@example.com",
} as const;
