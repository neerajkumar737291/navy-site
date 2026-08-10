import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";

/** Reads a boolean-ish env var, falling back when unset/empty. */
function envFlag(name: string, fallback: boolean): boolean {
  const raw = process.env[name];
  if (raw === undefined || raw.trim() === "") return fallback;
  return /^(1|true|yes|on)$/i.test(raw.trim());
}

export type SmtpConfig = {
  host: string;
  port: number;
  secure: boolean;
  requireTLS: boolean;
  rejectUnauthorized: boolean;
  user: string;
  pass: string;
  fromName: string;
  fromEmail: string;
};

/**
 * Builds the SMTP config from the environment.
 * Throws with a readable message when a mandatory value is missing so the
 * route can fail fast instead of handing nodemailer half a config.
 */
export function getSmtpConfig(): SmtpConfig {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;

  const missing = [
    !host && "SMTP_HOST",
    !user && "SMTP_USER",
    !pass && "SMTP_PASS",
  ].filter(Boolean);

  if (missing.length) {
    throw new Error(`Email service is not configured. Missing: ${missing.join(", ")}`);
  }

  const port = Number(process.env.SMTP_PORT ?? 587);
  if (!Number.isInteger(port) || port <= 0) {
    throw new Error(`Invalid SMTP_PORT: ${process.env.SMTP_PORT}`);
  }

  // Port 465 is implicit TLS (SMTPS). 587/25 start plaintext and upgrade via
  // STARTTLS, so requireTLS forces the upgrade instead of silently sending
  // credentials in the clear if the server does not advertise STARTTLS.
  const secure = envFlag("SMTP_SECURE", port === 465);

  return {
    host: host!,
    port,
    secure,
    requireTLS: envFlag("SMTP_REQUIRE_TLS", !secure),
    rejectUnauthorized: envFlag("SMTP_TLS_REJECT_UNAUTHORIZED", true),
    user: user!,
    pass: pass!,
    fromName: process.env.SMTP_FROM_NAME?.trim() || "Ocearis Alliance",
    fromEmail: process.env.SMTP_FROM_EMAIL?.trim() || user!,
  };
}

let cachedTransporter: Transporter | null = null;

/** Lazily creates and reuses a single verified-TLS transporter. */
export function getTransporter(config: SmtpConfig): Transporter {
  if (cachedTransporter) return cachedTransporter;

  cachedTransporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    requireTLS: config.requireTLS,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    tls: {
      // Reject self-signed / mismatched certificates. Only turn this off in a
      // local test setup via SMTP_TLS_REJECT_UNAUTHORIZED=false.
      rejectUnauthorized: config.rejectUnauthorized,
      minVersion: "TLSv1.2",
      servername: config.host,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  return cachedTransporter;
}

/** Escapes user input before it is interpolated into the HTML email body. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Strips CR/LF so a submitted value can never inject extra SMTP headers when
 * used in a Subject or Reply-To line.
 */
export function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
