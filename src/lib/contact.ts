import { z } from "zod";

const projectTypes = [
  "web_app",
  "ios_app",
  "internal_tool",
  "website",
  "not_sure",
] as const;

const budgets = [
  "under_5k",
  "5k_15k",
  "15k_30k",
  "30k_plus",
  "not_sure",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(80, "Name must be 80 characters or fewer"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address")
    .max(254, "Email address must be 254 characters or fewer")
    .email("Email address needs a complete address, like name@company.com"),
  projectType: z.enum(projectTypes, {
    message: "Please choose the kind of project you have in mind",
  }),
  budget: z.preprocess(
    (value) => (value === "" || value === null ? undefined : value),
    z.enum(budgets).optional(),
  ),
  message: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about what you want to make")
    .max(3000, "Project notes must be 3,000 characters or fewer"),
  website: z.string().max(0, "Leave this field empty").optional().default(""),
  turnstileToken: z.string().max(2048).optional().default(""),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export type ContactFieldErrors = Partial<
  Record<keyof ContactPayload, string[]>
>;

export type ContactSuccess = { ok: true };
export type ContactFailure = {
  ok: false;
  code: "INVALID_INPUT" | "SPAM_BLOCKED" | "EMAIL_FAILED";
  fieldErrors?: ContactFieldErrors;
};

export type ContactResponse = ContactSuccess | ContactFailure;

export function toFieldErrors(error: z.ZodError<ContactPayload>) {
  return error.flatten().fieldErrors as ContactFieldErrors;
}
