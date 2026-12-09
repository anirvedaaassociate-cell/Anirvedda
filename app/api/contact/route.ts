import { NextResponse } from "next/server";
import { z } from "zod";
import { contactFormSchema } from "@/lib/validation";
import { insertContactSubmission } from "@/lib/supabase-server";
import { sendContactEmails } from "@/lib/resend-server";
import { getClientIdentifier, isRateLimited } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const identifier = getClientIdentifier(request);
  if (isRateLimited(`contact:${identifier}`)) {
    return NextResponse.json(
      { success: false, message: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 });
  }

  if (payload && typeof payload === "object" && "company" in payload && (payload as { company?: string }).company) {
    // Honeypot triggered — silently accept to avoid tipping off bots.
    return NextResponse.json({ success: true });
  }

  const parsed = contactFormSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message: "Please check the form and try again.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 400 }
    );
  }

  const { fullName, email, phone, subject, message } = parsed.data;
  const submittedAt = new Date();

  const [databaseResult, emailResult] = await Promise.allSettled([
    insertContactSubmission({
      full_name: fullName,
      email,
      phone,
      subject: subject || null,
      message,
    }),
    sendContactEmails({
      fullName,
      email,
      phone,
      subject: subject || "",
      message,
      submittedAt,
    }),
  ]);

  if (emailResult.status === "rejected") {
    console.error("Contact notification email failed:", emailResult.reason);
    return NextResponse.json(
      { success: false, message: "We could not process your request right now. Please try again shortly." },
      { status: 500 }
    );
  }

  if (databaseResult.status === "rejected") {
    console.error("Contact submission failed to save:", databaseResult.reason);
  }

  return NextResponse.json({ success: true });
}
