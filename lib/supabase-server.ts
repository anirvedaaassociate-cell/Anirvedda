import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client using the secret key.
 * This must never be imported from a Client Component or exposed to the browser.
 */
function getServerSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    throw new Error("Supabase server credentials are not configured.");
  }

  return createClient(url, secretKey, {
    auth: { persistSession: false },
  });
}

export interface ContactSubmissionInput {
  full_name: string;
  email: string;
  phone: string;
  subject: string | null;
  message: string;
}

export interface QuoteRequestInput {
  full_name: string;
  email: string;
  phone: string;
  city: string | null;
  service: string;
  investment_range: string | null;
}

export async function insertContactSubmission(input: ContactSubmissionInput) {
  const supabase = getServerSupabaseClient();
  const { error } = await supabase.from("contact_submissions").insert(input);
  if (error) {
    console.error("Supabase contact_submissions insert failed:", error.message);
    throw new Error("DATABASE_ERROR");
  }
}

export async function insertQuoteRequest(input: QuoteRequestInput) {
  const supabase = getServerSupabaseClient();
  const { error } = await supabase.from("quote_requests").insert(input);
  if (error) {
    console.error("Supabase quote_requests insert failed:", error.message);
    throw new Error("DATABASE_ERROR");
  }
}
