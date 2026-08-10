import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  EMAIL_REGEX,
  escapeHtml,
  getSmtpConfig,
  getTransporter,
  sanitizeHeader,
} from "@/lib/mail";

// nodemailer needs Node APIs (net/tls), so this route must not run on Edge.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Human-readable labels for the fields the site's forms submit. */
const FIELD_LABELS: Record<string, string> = {
  fullName: "Full Name",
  email: "Email Address",
  phone: "Phone Number",
  inquiryType: "Inquiry Type",
  subject: "Subject",
  rank: "Desired Rank / Position",
  experience: "Sea Experience",
  certifications: "Certifications (COP / CoC)",
  message: "Message",
};

/** Preferred display order per form; anything else is appended automatically. */
const FIELD_ORDER: Record<string, string[]> = {
  careers: [
    "fullName",
    "email",
    "phone",
    "rank",
    "experience",
    "certifications",
    "message",
  ],
  contact: ["fullName", "email", "inquiryType", "subject", "message"],
};

const REQUIRED_FIELDS = ["fullName", "email", "message"];

/** Turns a camelCase key with no configured label into "Camel Case". */
function labelFor(key: string): string {
  return (
    FIELD_LABELS[key] ??
    key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())
  );
}

/**
 * Collects every submitted field into ordered label/value pairs, so a field
 * added to a form later still reaches the inbox without touching this route.
 */
function collectFields(body: Record<string, unknown>, formType: string) {
  const order = FIELD_ORDER[formType] ?? [];
  const keys = [
    ...order.filter((key) => key in body),
    ...Object.keys(body).filter((key) => key !== "formType" && !order.includes(key)),
  ];

  return keys.map((key) => {
    const raw = body[key];
    const value =
      raw === null || raw === undefined || raw === ""
        ? "N/A"
        : Array.isArray(raw)
          ? raw.join(", ")
          : String(raw);
    return { label: labelFor(key), value };
  });
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const formType = typeof body.formType === "string" ? body.formType : "contact";

  const missing = REQUIRED_FIELDS.filter(
    (field) => typeof body[field] !== "string" || !(body[field] as string).trim()
  );
  if (missing.length) {
    return NextResponse.json(
      { error: `Missing required fields: ${missing.join(", ")}.` },
      { status: 400 }
    );
  }

  const fullName = (body.fullName as string).trim();
  const email = (body.email as string).trim();

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "Invalid email format." }, { status: 400 });
  }

  let config;
  try {
    config = getSmtpConfig();
  } catch (error) {
    console.error("SMTP configuration error", error);
    return NextResponse.json(
      { error: "Email service is not configured. Please contact the site administrator." },
      { status: 500 }
    );
  }

  const fields = collectFields(body, formType);

  const submittedAt = new Date().toLocaleString("en-GB", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "short",
  });

  const metadata = [
    { label: "Form", value: formType === "careers" ? "Careers Application" : "Contact Inquiry" },
    { label: "Submitted", value: `${submittedAt} (IST)` },
  ];

  const allRows = [...fields, ...metadata];

  const text = allRows.map(({ label, value }) => `${label}: ${value}`).join("\n");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#0d1b2e;line-height:1.6">
      <h2 style="margin:0 0 16px;color:#1b3b5f">
        ${formType === "careers" ? "New Career Application" : "New Website Inquiry"}
      </h2>
      <table cellpadding="8" cellspacing="0" border="0" style="border-collapse:collapse;width:100%;max-width:640px">
        ${allRows
          .map(
            ({ label, value }, index) => `
          <tr style="background:${index % 2 === 0 ? "#f5f7fa" : "#ffffff"}">
            <td style="vertical-align:top;font-weight:bold;width:200px;border:1px solid #dde3ea">
              ${escapeHtml(label)}
            </td>
            <td style="vertical-align:top;border:1px solid #dde3ea">
              ${escapeHtml(value).replace(/\n/g, "<br />")}
            </td>
          </tr>`
          )
          .join("")}
      </table>
    </div>
  `;

  const recipientEmail =
    formType === "careers"
      ? process.env.RECRUITMENT_EMAIL || config.fromEmail
      : process.env.GENERAL_HQ_EMAIL || config.fromEmail;

  const subject =
    formType === "careers"
      ? sanitizeHeader(`Career Application — ${fullName} (${body.rank || "Unspecified rank"})`)
      : sanitizeHeader(
          `[${body.inquiryType || "Inquiry"}] ${body.subject || "New inquiry"} — ${fullName}`
        );

  try {
    const transporter = getTransporter(config);

    await transporter.sendMail({
      from: `"${sanitizeHeader(config.fromName)}" <${config.fromEmail}>`,
      to: recipientEmail,
      // Replying in the inbox goes straight to the person who filled the form.
      replyTo: `"${sanitizeHeader(fullName)}" <${sanitizeHeader(email)}>`,
      subject,
      text,
      html,
    });
  } catch (error) {
    // Log the real cause server-side; never leak SMTP internals to the client.
    console.error("Email dispatch failed", error);
    return NextResponse.json(
      { error: "We could not send your message right now. Please try again later." },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      success: true,
      message: "Your submission has been successfully processed and dispatched.",
    },
    { status: 200 }
  );
}
