import { App } from "@/studio/App";
import { siteConfig } from "@/lib/site";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    description: siteConfig.description,
    knowsAbout: [
      "Web application development",
      "iOS application development",
      "Internal business tools",
      "Small business websites",
    ],
  };

  // Expose only the public widget key and only when the server can deliver.
  const verificationKey =
    process.env.CONTACT_TO_EMAIL === siteConfig.email &&
    process.env.CONTACT_FROM_EMAIL &&
    process.env.RESEND_API_KEY &&
    process.env.TURNSTILE_SECRET_KEY
      ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ""
      : "";
  return (
    <>
      <App verificationKey={verificationKey} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
