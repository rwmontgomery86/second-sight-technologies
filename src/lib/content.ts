export type NavigationItem = {
  label: string;
  href: `#${string}`;
};

export type ProjectKind = "lensloop" | "pto" | "jewelry" | "notifeyes";

export type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  platform: string;
  summary: string;
  detail: string;
  tags: readonly string[];
  preview: ProjectKind;
};

export type Capability = {
  number: string;
  title: string;
  description: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const navigation: readonly NavigationItem[] = [
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

export const projects: readonly Project[] = [
  {
    id: "lensloop",
    number: "01",
    title: "LensLoop",
    category: "Practice workflow",
    platform: "Web application",
    summary: "Contact-lens follow-up, made visible to the whole practice.",
    detail:
      "A lightweight tracker for upcoming check-ins and unresolved comfort or vision issues, designed so any staff member can see what needs attention next.",
    tags: ["Next.js", "Supabase", "Operations"],
    preview: "lensloop",
  },
  {
    id: "pto-hub",
    number: "02",
    title: "PTO Hub",
    category: "Workforce operations",
    platform: "Web application",
    summary: "Schedules, time, and PTO in one dependable workspace.",
    detail:
      "An invite-only operations app covering schedules, time clocks, reviewed timesheets, PTO accrual, blackout periods, and privacy-safe team calendars.",
    tags: ["React", "Supabase", "Cloudflare"],
    preview: "pto",
  },
  {
    id: "taylored-beaded",
    number: "03",
    title: "Taylored & Beaded",
    category: "Independent retail",
    platform: "Showcase website",
    summary: "A bright storefront for one-of-a-kind handmade jewelry.",
    detail:
      "An image-led catalog where visitors can explore handmade pieces and send an inquiry, with simple content editing and no forced checkout flow.",
    tags: ["Next.js", "Sanity", "Resend"],
    preview: "jewelry",
  },
  {
    id: "notifeyes",
    number: "04",
    title: "NotifEyes",
    category: "Healthcare staffing",
    platform: "Web + iOS",
    summary: "Fill-in optometry shifts, matched by place and preference.",
    detail:
      "A two-sided marketplace with geographic watch zones, shift applications, bookings, messaging, reviews, and near-real-time notifications.",
    tags: ["Next.js", "PostGIS", "iOS"],
    preview: "notifeyes",
  },
] as const;

export const capabilities: readonly Capability[] = [
  {
    number: "A.01",
    title: "Web applications",
    description:
      "Focused products for customers, teams, and operators, shaped around the work that actually needs to happen.",
  },
  {
    number: "A.02",
    title: "iOS applications",
    description:
      "Native experiences that feel at home on Apple platforms, from first interaction through release-ready detail.",
  },
  {
    number: "A.03",
    title: "Internal tools",
    description:
      "Practical systems that replace fragile spreadsheets, repeated handoffs, and hard-to-see operational gaps.",
  },
  {
    number: "A.04",
    title: "Focused websites",
    description:
      "Distinctive, fast sites that make a small business easier to understand, trust, and contact.",
  },
] as const;

export const processSteps: readonly ProcessStep[] = [
  {
    number: "01 / FOCUS",
    title: "See clearly",
    description:
      "We turn the fuzzy beginning into a useful brief: who it serves, what it must do, and what can wait.",
  },
  {
    number: "02 / MAKE",
    title: "Build deliberately",
    description:
      "Design and engineering move together, so the product becomes tangible early and decisions stay grounded.",
  },
  {
    number: "03 / REFINE",
    title: "Sharpen the result",
    description:
      "We test the real experience, resolve rough edges, and leave you with something dependable and ready to grow.",
  },
] as const;

export const projectTypeOptions = [
  ["", "Choose a project type"],
  ["web_app", "Web application"],
  ["ios_app", "iOS application"],
  ["internal_tool", "Internal tool"],
  ["website", "Business website"],
  ["not_sure", "Not sure yet"],
] as const;

export const budgetOptions = [
  ["", "Choose a range (optional)"],
  ["under_5k", "Under $5,000"],
  ["5k_15k", "$5,000–$15,000"],
  ["15k_30k", "$15,000–$30,000"],
  ["30k_plus", "$30,000+"],
  ["not_sure", "Not sure yet"],
] as const;
