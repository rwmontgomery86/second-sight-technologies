import { Resend } from "resend";
import type { ContactPayload } from "@/lib/contact";

const projectLabels: Record<ContactPayload["projectType"], string> = {
  web_app: "Web application",
  ios_app: "iOS application",
  internal_tool: "Internal tool",
  website: "Business website",
  not_sure: "Not sure yet",
};

const budgetLabels: Record<NonNullable<ContactPayload["budget"]>, string> = {
  under_5k: "Under $5,000",
  "5k_15k": "$5,000–$15,000",
  "15k_30k": "$15,000–$30,000",
  "30k_plus": "$30,000+",
  not_sure: "Not sure yet",
};

function InquiryEmail({ inquiry }: { inquiry: ContactPayload }) {
  return (
    <main
      style={{
        background: "#f8f3e8",
        color: "#0f253d",
        fontFamily: "Arial, sans-serif",
        padding: "32px",
      }}
    >
      <p style={{ color: "#124ee8", fontSize: "12px", letterSpacing: "0.12em" }}>
        SECOND SIGHT TECHNOLOGIES · NEW INQUIRY
      </p>
      <h1 style={{ fontSize: "32px", lineHeight: 1.1, margin: "24px 0" }}>
        {inquiry.name} has a project in mind.
      </h1>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <tbody>
          <tr>
            <th style={labelStyle}>Email</th>
            <td style={valueStyle}>{inquiry.email}</td>
          </tr>
          <tr>
            <th style={labelStyle}>Project</th>
            <td style={valueStyle}>{projectLabels[inquiry.projectType]}</td>
          </tr>
          <tr>
            <th style={labelStyle}>Budget</th>
            <td style={valueStyle}>
              {inquiry.budget ? budgetLabels[inquiry.budget] : "Not provided"}
            </td>
          </tr>
        </tbody>
      </table>
      <h2 style={{ fontSize: "16px", margin: "32px 0 12px" }}>Project notes</h2>
      <p style={{ lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{inquiry.message}</p>
    </main>
  );
}

const labelStyle = {
  borderBottom: "1px solid #b7bdc4",
  fontSize: "12px",
  padding: "12px 16px 12px 0",
  textAlign: "left" as const,
  width: "100px",
};

const valueStyle = {
  borderBottom: "1px solid #b7bdc4",
  padding: "12px 0",
};

export async function sendInquiry(
  inquiry: ContactPayload,
  idempotencyKey: string,
) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("Email delivery is not configured");
    }
    return { id: "development-no-send" };
  }

  const resend = new Resend(apiKey);
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!to || !from) {
    throw new Error("Email delivery addresses are not configured");
  }

  const { data, error } = await resend.emails.send(
    {
      from,
      to,
      replyTo: inquiry.email,
      subject: `Project inquiry from ${inquiry.name}`,
      react: <InquiryEmail inquiry={inquiry} />,
      text: [
        `New project inquiry from ${inquiry.name}`,
        `Email: ${inquiry.email}`,
        `Project: ${projectLabels[inquiry.projectType]}`,
        `Budget: ${inquiry.budget ? budgetLabels[inquiry.budget] : "Not provided"}`,
        "",
        inquiry.message,
      ].join("\n"),
    },
    { idempotencyKey },
  );

  if (error || !data) {
    throw new Error("Email provider rejected the inquiry");
  }

  return data;
}
