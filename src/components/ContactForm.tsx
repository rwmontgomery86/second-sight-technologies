"use client";

import {
  useCallback,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { motion } from "motion/react";
import {
  contactSchema,
  toFieldErrors,
  type ContactFieldErrors,
  type ContactResponse,
} from "@/lib/contact";
import { budgetOptions, projectTypeOptions } from "@/lib/content";
import { trackEvent } from "@/lib/analytics";
import { siteConfig } from "@/lib/site";
import { Arrow } from "@/components/Arrow";
import { TurnstileWidget } from "@/components/TurnstileWidget";

type FormStatus = "idle" | "submitting" | "success" | "error";

const fieldNames = ["name", "email", "projectType", "budget", "message"] as const;

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [formMessage, setFormMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const idempotencyKey = useRef(crypto.randomUUID());
  const handleToken = useCallback((token: string) => setTurnstileToken(token), []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      projectType: formData.get("projectType"),
      budget: formData.get("budget"),
      message: formData.get("message"),
      website: formData.get("website"),
      turnstileToken,
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const errors = toFieldErrors(parsed.error);
      setFieldErrors(errors);
      setStatus("error");
      setFormMessage("A few details need attention before we can send this.");
      const firstInvalid = fieldNames.find((field) => errors[field]?.length);
      if (firstInvalid) {
        (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      }
      return;
    }

    setFieldErrors({});
    setStatus("submitting");
    setFormMessage("Sending your project inquiry…");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-idempotency-key": idempotencyKey.current,
        },
        body: JSON.stringify(parsed.data),
      });
      const result = (await response.json()) as ContactResponse;

      if (!result.ok) {
        setFieldErrors(result.fieldErrors || {});
        setStatus("error");
        setResetKey((value) => value + 1);
        setTurnstileToken("");
        setFormMessage(
          result.code === "SPAM_BLOCKED"
            ? "We could not verify this request. Please complete the security check and try again."
            : result.code === "EMAIL_FAILED"
              ? `We could not deliver your inquiry. Please try again or email ${siteConfig.email}.`
              : "A few details need attention before we can send this.",
        );
        return;
      }

      setStatus("success");
      setFormMessage("Your note is on its way. We’ll reply by email soon.");
      trackEvent("contact_success");
      form.reset();
      idempotencyKey.current = crypto.randomUUID();
    } catch {
      setStatus("error");
      setResetKey((value) => value + 1);
      setTurnstileToken("");
      setFormMessage(
        `We could not reach the server. Check your connection, try again, or email ${siteConfig.email}.`,
      );
    }
  }

  if (status === "success") {
    return (
      <motion.div
        className="contact-success"
        role="status"
        initial={{ opacity: 1, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="contact-success__target" aria-hidden="true" />
        <p className="eyebrow">MESSAGE / RECEIVED</p>
        <h3>We can see the beginning.</h3>
        <p>{formMessage}</p>
        <button
          type="button"
          className="text-button"
          onClick={() => {
            setStatus("idle");
            setFormMessage("");
            setResetKey((value) => value + 1);
            setTurnstileToken("");
          }}
        >
          Send another inquiry <Arrow />
        </button>
      </motion.div>
    );
  }

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      <div className="form-grid">
        <Field label="Your name" name="name" error={fieldErrors.name?.[0]}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
          />
        </Field>

        <Field label="Email address" name="email" error={fieldErrors.email?.[0]}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            inputMode="email"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
          />
        </Field>

        <Field
          label="What are we making?"
          name="projectType"
          error={fieldErrors.projectType?.[0]}
        >
          <select
            id="projectType"
            name="projectType"
            defaultValue=""
            aria-invalid={Boolean(fieldErrors.projectType)}
            aria-describedby={fieldErrors.projectType ? "projectType-error" : undefined}
          >
            {projectTypeOptions.map(([value, label]) => (
              <option key={value || "empty"} value={value} disabled={value === ""}>
                {label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Rough budget" name="budget" error={fieldErrors.budget?.[0]} hint="Optional">
          <select
            id="budget"
            name="budget"
            defaultValue=""
            aria-invalid={Boolean(fieldErrors.budget)}
            aria-describedby={fieldErrors.budget ? "budget-error" : undefined}
          >
            {budgetOptions.map(([value, label]) => (
              <option key={value || "empty"} value={value}>{label}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        label="Tell us what you can see so far"
        name="message"
        error={fieldErrors.message?.[0]}
        hint="The problem, the people it affects, and what a useful first version might do."
      >
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={3000}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "message-error" : "message-hint"}
        />
      </Field>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <TurnstileWidget onToken={handleToken} resetKey={resetKey} />

      <div className="form-footer">
        <p className="form-privacy">
          Your details are used only to reply to this inquiry. Nothing is added to a marketing list.
        </p>
        <button className="button button--coral" type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending your inquiry…" : "Send project inquiry"}
          {status !== "submitting" ? <Arrow /> : <span className="sending-dot" aria-hidden="true" />}
        </button>
      </div>

      <p
        className={`form-status${status === "error" ? " form-status--error" : ""}`}
        aria-live="polite"
        role={status === "error" ? "alert" : "status"}
      >
        {formMessage}
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  hint,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {children}
      {hint && !error ? <small id={`${name}-hint`}>{hint}</small> : null}
      {error ? <small className="field-error" id={`${name}-error`}>{error}</small> : null}
    </div>
  );
}
