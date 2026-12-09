"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { InputField, SelectField } from "@/components/ui/field";
import { ErrorBanner, LoadingSpinner, SuccessState } from "@/components/ui/form-states";
import { quoteFormSchema } from "@/lib/validation";
import { INVESTMENT_RANGE_OPTIONS, QUOTE_SERVICE_OPTIONS } from "@/lib/constants";

type FieldErrors = Partial<Record<"fullName" | "email" | "phone" | "city" | "service" | "investmentRange", string>>;

export function QuoteForm({
  defaultService,
  onSuccessClose,
}: {
  defaultService?: string;
  onSuccessClose?: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);

  if (status === "success") {
    return (
      <SuccessState
        title="Request Received"
        message="Thank you for reaching out to Anirvedaa Associate LLP. Your request has been successfully received, and our team will get in touch with you shortly."
        action={
          onSuccessClose && (
            <Button variant="outline" onClick={onSuccessClose}>
              Close
            </Button>
          )
        }
      />
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const formData = new FormData(e.currentTarget);
    const values = {
      fullName: String(formData.get("fullName") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      city: String(formData.get("city") || ""),
      service: String(formData.get("service") || ""),
      investmentRange: String(formData.get("investmentRange") || ""),
      company: String(formData.get("company") || ""),
    };

    const parsed = quoteFormSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setServerError(data.message || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setServerError("We could not reach our servers. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Get a Quote</p>
      <h3 className="mt-2 font-serif text-3xl text-primary-dark">Tell us about your goals</h3>
      <p className="mt-2 text-sm text-muted-green">
        Share a few details and our team will reach out to guide you further.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

        {serverError && <ErrorBanner message={serverError} />}

        <div className="grid gap-5 sm:grid-cols-2">
          <InputField id="quote-fullName" name="fullName" label="Full Name" required error={errors.fullName} autoComplete="name" />
          <InputField id="quote-email" name="email" type="email" label="Email Address" required error={errors.email} autoComplete="email" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <InputField id="quote-phone" name="phone" type="tel" label="Phone Number" required error={errors.phone} autoComplete="tel" />
          <InputField id="quote-city" name="city" label="City" error={errors.city} autoComplete="address-level2" />
        </div>
        <SelectField
          id="quote-service"
          name="service"
          label="Service Interested In"
          required
          error={errors.service}
          options={QUOTE_SERVICE_OPTIONS}
          placeholder="Select a service"
          defaultValue={defaultService}
        />
        <SelectField
          id="quote-investmentRange"
          name="investmentRange"
          label="Investment Range"
          error={errors.investmentRange}
          options={INVESTMENT_RANGE_OPTIONS}
          placeholder="Select an approximate range"
        />

        <Button type="submit" disabled={status === "submitting"} className="w-full sm:w-auto">
          {status === "submitting" ? (
            <>
              <LoadingSpinner /> Submitting…
            </>
          ) : (
            "Submit Request"
          )}
        </Button>
      </form>
    </div>
  );
}
