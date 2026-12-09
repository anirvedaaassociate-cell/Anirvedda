import { NextResponse } from "next/server";
import { z } from "zod";
import { quoteFormSchema } from "@/lib/validation";
import { insertQuoteRequest } from "@/lib/supabase-server";
import { sendQuoteEmails } from "@/lib/resend-server";
import { getClientIdentifier, isRateLimited } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const identifier = getClientIdentifier(request);
  if (isRateLimited(`quote:${identifier}`)) {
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

  const parsed = quoteFormSchema.safeParse(payload);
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

  const { fullName, email, phone, city, service, investmentRange } = parsed.data;
  const submittedAt = new Date();

  try {
    await insertQuoteRequest({
      full_name: fullName,
      email,
      phone,
      city: city || null,
      service,
      investment_range: investmentRange || null,
    });
  } catch (error) {
    console.error("Quote submission failed to save:", error);
    return NextResponse.json(
      { success: false, message: "We could not process your request right now. Please try again shortly." },
      { status: 500 }
    );
  }

  await sendQuoteEmails({
    fullName,
    email,
    phone,
    city: city || "",
    service,
    investmentRange: investmentRange || "",
    submittedAt,
  });

  return NextResponse.json({ success: true });
}
