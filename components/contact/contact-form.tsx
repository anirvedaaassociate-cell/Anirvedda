"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { InputField, TextareaField } from "@/components/ui/field";
import { ErrorBanner, LoadingSpinner, SuccessState } from "@/components/ui/form-states";
import { contactFormSchema } from "@/lib/validation";

type FieldErrors = Partial<Record<"fullName" | "email" | "phone" | "subject" | "message", string>>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);

  if (status === "success") {
    return (
      <SuccessState
        title="Thank You"
        message="Your message has been received. Our team will get back to you shortly."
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
      subject: String(formData.get("subject") || ""),
      message: String(formData.get("message") || ""),
      company: String(formData.get("company") || ""),
    };

    const parsed = contactFormSchema.safeParse(values);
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
      const res = await fetch("/api/contact", {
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
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {serverError && <ErrorBanner message={serverError} />}

      <div className="grid gap-5 sm:grid-cols-2">
        <InputField id="contact-fullName" name="fullName" label="Full Name" required error={errors.fullName} autoComplete="name" />
        <InputField id="contact-email" name="email" type="email" label="Email Address" required error={errors.email} autoComplete="email" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <InputField id="contact-phone" name="phone" type="tel" label="Phone Number" required error={errors.phone} autoComplete="tel" />
        <InputField id="contact-subject" name="subject" label="Subject" error={errors.subject} />
      </div>
      <TextareaField id="contact-message" name="message" label="Message" required error={errors.message} />

      <Button type="submit" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" ? (
          <>
            <LoadingSpinner /> Sending…
          </>
        ) : (
          "Send Message"
        )}
      </Button>
    </form>
  );
}
