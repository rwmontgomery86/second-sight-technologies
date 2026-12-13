import { siteConfig } from "@/lib/site";
export const inbox = siteConfig.email;
export const types = {
  website: "Website",
  web_app: "Web app",
  ios_app: "iOS app",
  internal_tool: "Internal tool",
  not_sure: "I’m not sure yet",
};
export const emptyInquiry = {
  email: "",
  name: "",
  projectType: "",
  message: "",
};

export function validate(data) {
  const errors = {};
  if (data.name.trim().length < 2 || data.name.length > 80)
    errors.name = "Enter your name.";
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) ||
    data.email.length > 254
  )
    errors.email = "Enter an email like name@company.com.";
  if (!Object.hasOwn(types, data.projectType))
    errors.projectType = "Choose a project type or “I’m not sure yet”.";
  if (data.message.trim().length < 20)
    errors.message =
      "Please add a little more detail (at least 20 characters).";
  if (data.message.length > 3000)
    errors.message = "Please keep your note under 3,000 characters.";
  return errors;
}

export function draftFor(data) {
  const subject = "Project inquiry — " + types[data.projectType];
  const body = [
    data.message.trim(),
    data.name.trim() + "\n" + data.email.trim(),
  ].join("\n\n");
  const brief = subject + "\n\n" + body;
  const url =
    "mailto:" +
    inbox +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body.replace(/\r?\n/g, "\r\n"));
  return { brief, url };
}

// The existing studio site owns delivery and verification. Only use its same-origin route.
export async function deliver(data, token, requestKey, send = fetch) {
  if (!token || !requestKey || Object.keys(validate(data)).length)
    return { ok: false, code: "INCOMPLETE" };
  const { name, email, message, projectType } = data;
  try {
    const response = await send("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-idempotency-key": requestKey,
      },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        projectType,
        turnstileToken: token,
        website: "",
      }),
      signal: AbortSignal.timeout(20000),
    });
    const result = await response.json();
    if (response.ok && result?.ok === true) return { ok: true };
    return {
      ok: false,
      code: result?.code || "UNKNOWN",
      fieldErrors: result?.fieldErrors,
    };
  } catch {
    return { ok: false, code: "UNKNOWN" };
  }
}
