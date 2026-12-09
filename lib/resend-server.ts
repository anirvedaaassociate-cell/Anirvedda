import "server-only";
import { Resend } from "resend";
import { CONTACT } from "@/lib/constants";
import {
  contactConfirmationEmail,
  contactNotificationEmail,
  quoteConfirmationEmail,
  quoteNotificationEmail,
} from "@/lib/email-templates";

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured.");
  }
  return new Resend(apiKey);
}

function getFromAddress() {
  return process.env.RESEND_FROM_EMAIL || "Anirvedaa Associate LLP <onboarding@resend.dev>";
}

function getNotificationAddress() {
  return process.env.NOTIFICATION_EMAIL || CONTACT.email;
}

type SendEmailResponse = Awaited<ReturnType<Resend["emails"]["send"]>>;

async function attemptSend(label: string, send: () => Promise<SendEmailResponse>) {
  try {
    const { error } = await send();
    if (error) {
      console.error(`Resend email failed (${label}):`, error);
      return false;
    }
    return true;
  } catch (error) {
    console.error(`Resend email failed (${label}):`, error);
    return false;
  }
}

/**
 * Fire-and-forget style helper: logs failures instead of throwing, so that a
 * successful database write is never rolled back or reported as failed just
 * because the email provider had an issue.
 */
async function safeSend(label: string, send: () => Promise<SendEmailResponse>) {
  await attemptSend(label, send);
}

async function sendOrThrow(label: string, send: () => Promise<SendEmailResponse>) {
  const sent = await attemptSend(label, send);
  if (!sent) {
    throw new Error(`Resend email failed (${label}).`);
  }
}

export async function sendContactEmails(data: {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  submittedAt: Date;
}) {
  const resend = getResendClient();
  const from = getFromAddress();

  await Promise.all([
    sendOrThrow("contact-notification", () =>
      resend.emails.send({
        from,
        to: getNotificationAddress(),
        replyTo: data.email,
        subject: `New Contact Submission — ${data.fullName}`,
        html: contactNotificationEmail(data),
      })
    ),
    safeSend("contact-confirmation", () =>
      resend.emails.send({
        from,
        to: data.email,
        subject: "Thank you for contacting Anirvedaa Associate LLP",
        html: contactConfirmationEmail({ fullName: data.fullName }),
      })
    ),
  ]);
}

export async function sendQuoteEmails(data: {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  service: string;
  investmentRange: string;
  submittedAt: Date;
}) {
  const resend = getResendClient();
  const from = getFromAddress();

  await Promise.all([
    safeSend("quote-notification", () =>
      resend.emails.send({
        from,
        to: getNotificationAddress(),
        replyTo: data.email,
        subject: `New Quote Request — ${data.fullName} (${data.service})`,
        html: quoteNotificationEmail(data),
      })
    ),
    safeSend("quote-confirmation", () =>
      resend.emails.send({
        from,
        to: data.email,
        subject: "Your Request Has Been Received — Anirvedaa Associate LLP",
        html: quoteConfirmationEmail({ fullName: data.fullName, service: data.service }),
      })
    ),
  ]);
}
