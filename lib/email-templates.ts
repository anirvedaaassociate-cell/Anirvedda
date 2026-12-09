import "server-only";
import { CONTACT, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

const BRAND = {
  green: "#0f4a43",
  greenDark: "#0a3630",
  gold: "#cfa873",
  cream: "#e9d8c0",
  white: "#ffffff",
  ink: "#1a2422",
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatTimestamp(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date) + " IST";
}

function emailShell(opts: { preheader: string; bodyHtml: string }) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(SITE_NAME)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:${BRAND.cream};font-family:Georgia,'Times New Roman',serif;">
    <div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(opts.preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${BRAND.cream};padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background-color:${BRAND.white};border-radius:4px;overflow:hidden;">
            <tr>
              <td style="background-color:${BRAND.green};padding:28px 32px;">
                <p style="margin:0;color:${BRAND.white};font-size:20px;letter-spacing:0.04em;font-family:Georgia,'Times New Roman',serif;">${escapeHtml(SITE_NAME)}</p>
                <p style="margin:4px 0 0;color:${BRAND.gold};font-size:12px;letter-spacing:0.08em;text-transform:uppercase;font-family:Arial,Helvetica,sans-serif;">${escapeHtml(SITE_TAGLINE)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;font-family:Arial,Helvetica,sans-serif;color:${BRAND.ink};">
                ${opts.bodyHtml}
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px;background-color:#f7f3ec;border-top:1px solid ${BRAND.cream};">
                <p style="margin:0;font-size:12px;color:#6b7573;font-family:Arial,Helvetica,sans-serif;">
                  ${escapeHtml(SITE_NAME)} &middot; ${CONTACT.address.map(escapeHtml).join(", ")}
                </p>
                <p style="margin:6px 0 0;font-size:12px;color:#6b7573;font-family:Arial,Helvetica,sans-serif;">
                  ${escapeHtml(CONTACT.email)} &middot; ${escapeHtml(CONTACT.phone)}
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function detailRow(label: string, value: string) {
  return `<tr>
    <td style="padding:10px 0;border-bottom:1px solid #eee;font-size:13px;color:#6b7573;width:170px;vertical-align:top;">${escapeHtml(label)}</td>
    <td style="padding:10px 0;border-bottom:1px solid #eee;font-size:14px;color:${BRAND.ink};vertical-align:top;">${escapeHtml(value)}</td>
  </tr>`;
}

export function contactNotificationEmail(data: {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  submittedAt: Date;
}) {
  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:15px;">A new contact form submission has been received on the website.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${detailRow("Name", data.fullName)}
      ${detailRow("Email", data.email)}
      ${detailRow("Phone", data.phone)}
      ${detailRow("Subject", data.subject || "—")}
      ${detailRow("Submitted", formatTimestamp(data.submittedAt))}
    </table>
    <p style="margin:20px 0 6px;font-size:13px;color:#6b7573;">Message</p>
    <p style="margin:0;font-size:14px;line-height:1.6;white-space:pre-wrap;background:#f7f3ec;padding:16px;border-radius:4px;">${escapeHtml(data.message)}</p>
  `;
  return emailShell({ preheader: `New contact submission from ${data.fullName}`, bodyHtml });
}

export function contactConfirmationEmail(data: { fullName: string }) {
  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:16px;font-family:Georgia,'Times New Roman',serif;">Dear ${escapeHtml(data.fullName)},</p>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.7;">
      Thank you for contacting ${escapeHtml(SITE_NAME)}. We have received your message and a member of our
      team will get in touch with you shortly.
    </p>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.7;">
      In the meantime, if your matter is time sensitive, you are welcome to reach us directly at
      <a href="mailto:${escapeHtml(CONTACT.email)}" style="color:${BRAND.green};">${escapeHtml(CONTACT.email)}</a>
      or <a href="tel:${escapeHtml(CONTACT.phoneRaw)}" style="color:${BRAND.green};">${escapeHtml(CONTACT.phone)}</a>.
    </p>
    <p style="margin:24px 0 0;font-size:15px;">Warm regards,<br />${escapeHtml(SITE_NAME)}</p>
  `;
  return emailShell({ preheader: "We have received your message.", bodyHtml });
}

export function quoteNotificationEmail(data: {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  service: string;
  investmentRange: string;
  submittedAt: Date;
}) {
  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:15px;">A new quote request has been received on the website.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${detailRow("Full Name", data.fullName)}
      ${detailRow("Email", data.email)}
      ${detailRow("Phone", data.phone)}
      ${detailRow("City", data.city || "—")}
      ${detailRow("Service Interested In", data.service)}
      ${detailRow("Investment Range", data.investmentRange || "—")}
      ${detailRow("Submitted", formatTimestamp(data.submittedAt))}
    </table>
  `;
  return emailShell({ preheader: `New quote request from ${data.fullName}`, bodyHtml });
}

export function quoteConfirmationEmail(data: { fullName: string; service: string }) {
  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:16px;font-family:Georgia,'Times New Roman',serif;">Dear ${escapeHtml(data.fullName)},</p>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.7;">
      Thank you for reaching out to ${escapeHtml(SITE_NAME)} regarding <strong>${escapeHtml(data.service)}</strong>.
      Your request has been successfully received, and our team will get in touch with you to understand your
      requirements and guide you further.
    </p>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.7;">
      If you have any immediate questions, feel free to reach us at
      <a href="mailto:${escapeHtml(CONTACT.email)}" style="color:${BRAND.green};">${escapeHtml(CONTACT.email)}</a>
      or <a href="tel:${escapeHtml(CONTACT.phoneRaw)}" style="color:${BRAND.green};">${escapeHtml(CONTACT.phone)}</a>.
    </p>
    <p style="margin:24px 0 0;font-size:15px;">Warm regards,<br />${escapeHtml(SITE_NAME)}</p>
  `;
  return emailShell({ preheader: "Your request has been received.", bodyHtml });
}
