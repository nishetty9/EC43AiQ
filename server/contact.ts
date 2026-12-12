import type { Express, Request, Response } from "express";
import nodemailer, { type Transporter } from "nodemailer";
import { log } from "./index";

/**
 * Contact form endpoint: POST /api/contact
 *
 * The destination address lives ONLY in server environment variables, so it is
 * never sent to the browser or included in the client bundle.
 *
 * Required environment variables (set in your hosting provider's environment/secrets settings, or in a local .env file):
 *   SMTP_USER   - the Gmail address that sends the mail (also the default recipient)
 *   SMTP_PASS   - a Gmail "App Password" (NOT the normal Gmail password)
 * Optional:
 *   CONTACT_TO  - where submissions are delivered (defaults to SMTP_USER)
 *   SMTP_HOST / SMTP_PORT - defaults to Gmail (smtp.gmail.com:465)
 */

const LIMITS = { name: 100, company: 150, email: 254, message: 5000 };
const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;

// Simple in-memory rate limit: max 5 submissions per IP per 15 minutes.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 10_000) hits.clear(); // keep memory bounded
  return recent.length > MAX_PER_WINDOW;
}

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  // Strip control characters (incl. CR/LF, which could be abused in headers) and trim.
  return value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);
}

let transporter: Transporter | null = null;
function getTransporter(): Transporter | null {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 465);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  }
  return transporter;
}

export function registerContactRoute(app: Express) {
  app.post("/api/contact", async (req: Request, res: Response) => {
    const body = req.body ?? {};

    // Honeypot: real visitors never see or fill the "website" field; bots often do.
    // Pretend success so bots don't learn they were blocked.
    if (typeof body.website === "string" && body.website.trim() !== "") {
      return res.json({ ok: true });
    }

    if (rateLimited(req.ip ?? "unknown")) {
      return res.status(429).json({ ok: false, error: "Too many messages. Please try again later." });
    }

    const name = clean(body.name, LIMITS.name);
    const company = clean(body.company, LIMITS.company);
    const email = clean(body.email, LIMITS.email);
    // Message keeps its line breaks, so only strip other control characters.
    const message =
      typeof body.message === "string"
        ? body.message.replace(/[\u0000-\u0009\u000b\u000c\u000e-\u001f\u007f]+/g, " ").trim().slice(0, LIMITS.message)
        : "";

    const errors: Record<string, string> = {};
    if (!name) errors.name = "Please enter your name.";
    if (!company) errors.company = "Please enter your company name.";
    if (!email) errors.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
    if (Object.keys(errors).length) {
      return res.status(400).json({ ok: false, error: "Please check the highlighted fields.", errors });
    }

    const text = [
      "New enquiry from the EC43AIQ website contact form",
      "",
      `Name:    ${name}`,
      `Company: ${company}`,
      `Email:   ${email}`,
      "",
      "Message:",
      message || "(none)",
      "",
      `Received: ${new Date().toISOString()}`,
    ].join("\n");

    const mailer = getTransporter();
    if (!mailer) {
      if (process.env.NODE_ENV !== "production") {
        // Local development without email configured: log instead of sending.
        log(`[dev] contact form submission (email not configured, not sent):\n${text}`, "contact");
        return res.json({ ok: true });
      }
      console.error("Contact form: SMTP_USER / SMTP_PASS not configured");
      return res.status(503).json({ ok: false, error: "The contact form is temporarily unavailable." });
    }

    try {
      await mailer.sendMail({
        from: `"EC43AIQ Website" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_TO || process.env.SMTP_USER,
        subject: `Website enquiry: ${name} (${company})`,
        text,
      });
      log(`contact form email sent for ${company}`, "contact");
      return res.json({ ok: true });
    } catch (err) {
      console.error("Contact form: failed to send email", err);
      return res.status(502).json({ ok: false, error: "Sorry, your message could not be sent. Please try again later." });
    }
  });
}
