"use server";

import { z } from "zod";

import { sendContactRequest, sendNewsletterSignup } from "@/lib/email";
import type { FormState } from "@/lib/form-state";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  organisation: z.string().trim().max(120),
  email: z.email("Please enter a valid email address."),
  phone: z.string().trim().refine(
    (value) => value === "" || /^[+\d][\d\s()-]{6,39}$/.test(value),
    "Please enter a valid phone number.",
  ),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(2000),
  healthCheck: z.boolean(),
});

function readIssues(error: z.ZodError) {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!fieldErrors[key]) fieldErrors[key] = [];
    fieldErrors[key].push(issue.message);
  }
  return fieldErrors;
}

export async function submitContact(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = contactSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    organisation: String(formData.get("organisation") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    message: String(formData.get("message") ?? ""),
    healthCheck: formData.get("healthCheck") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors: readIssues(parsed.error),
    };
  }

  try {
    const result = await sendContactRequest(parsed.data);
    return result.delivered
      ? {
          status: "success",
          message:
            "Thanks — your message is on its way. We reply to enquiries within one working day.",
        }
      : {
          status: "success",
          message:
            "Thanks. Your message is ready below — open your email app to send it, or chat with us on WhatsApp.",
          mailto: result.mailto,
        };
  } catch {
    return {
      status: "error",
      message:
        "We couldn't send that just now. Please try again, or reach us on WhatsApp — we'd rather miss nothing.",
    };
  }
}

const newsletterSchema = z.object({
  email: z.email("Please enter a valid email address."),
});

export async function submitNewsletter(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = newsletterSchema.safeParse({
    email: String(formData.get("email") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please enter a valid email address.",
      fieldErrors: readIssues(parsed.error),
    };
  }

  try {
    const result = await sendNewsletterSignup(parsed.data.email);
    return result.delivered
      ? { status: "success", message: "You're on the list. Thanks for joining." }
      : {
          status: "success",
          message: "Almost there — open your email app to confirm your sign-up.",
          mailto: result.mailto,
        };
  } catch {
    return { status: "error", message: "Please try again in a moment." };
  }
}
