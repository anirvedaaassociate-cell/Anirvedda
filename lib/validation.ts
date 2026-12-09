import { z } from "zod";
import { INVESTMENT_RANGE_OPTIONS, QUOTE_SERVICE_OPTIONS } from "@/lib/constants";

const nameSchema = z
  .string()
  .trim()
  .min(2, "Please enter your full name.")
  .max(120, "Name is too long.");

const emailSchema = z
  .string()
  .trim()
  .min(1, "Please enter your email address.")
  .max(160)
  .email("Please enter a valid email address.");

const phoneSchema = z
  .string()
  .trim()
  .min(7, "Please enter a valid phone number.")
  .max(20, "Please enter a valid phone number.")
  .regex(/^[0-9+\-()\s]+$/, "Please enter a valid phone number.");

export const contactFormSchema = z.object({
  fullName: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  subject: z.string().trim().max(160).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few more details in your message.")
    .max(2000, "Message is too long."),
  company: z.string().optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const quoteFormSchema = z.object({
  fullName: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  city: z.string().trim().max(120).optional().or(z.literal("")),
  service: z.enum(QUOTE_SERVICE_OPTIONS as unknown as [string, ...string[]], {
    error: "Please select a service you are interested in.",
  }),
  investmentRange: z
    .enum(INVESTMENT_RANGE_OPTIONS as unknown as [string, ...string[]])
    .optional()
    .or(z.literal("")),
  company: z.string().optional().or(z.literal("")),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;
