import { siteConfig } from "@/lib/site";

type ContactPayload = {
  name: string;
  organisation: string;
  email: string;
  phone: string;
  message: string;
  healthCheck: boolean;
};

type SendResult = { delivered: boolean; mailto?: string };

const RESEND_ENDPOINT = "https://api.resend.com/emails";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[char];
  });
}

function mailtoLink(payload: ContactPayload) {
  const subject = payload.healthCheck
    ? "Free IT Health Check request"
    : `Website enquiry from ${payload.name}`;
  const body = [
    `Name: ${payload.name}`,
    `Organisation: ${payload.organisation || "—"}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone || "—"}`,
    `Free IT Health Check: ${payload.healthCheck ? "Yes" : "No"}`,
    "",
    payload.message,
  ].join("\n");

  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

async function sendViaResend(input: {
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM ?? "Hive Tech Website <onboarding@resend.dev>",
      to: [process.env.CONTACT_EMAIL ?? siteConfig.email],
      ...(input.replyTo ? { reply_to: input.replyTo } : {}),
      subject: input.subject,
      text: input.text,
      html: input.html,
    }),
  });

  if (!response.ok) {
    throw new Error(`Email provider returned ${response.status}`);
  }
  return true;
}

export async function sendContactRequest(payload: ContactPayload): Promise<SendResult> {
  const subject = payload.healthCheck
    ? `Free IT Health Check request — ${payload.organisation || payload.name}`
    : `Website enquiry — ${payload.organisation || payload.name}`;

  const text = [
    `Name: ${payload.name}`,
    `Organisation: ${payload.organisation || "—"}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone || "—"}`,
    `Free IT Health Check: ${payload.healthCheck ? "Yes" : "No"}`,
    "",
    payload.message,
  ].join("\n");

  try {
    const delivered = await sendViaResend({
      subject,
      text,
      replyTo: payload.email,
      html: `<div style="font-family:Arial,sans-serif;color:#0E1F3D;line-height:1.6">
        <h2 style="margin:0 0 16px">${escapeHtml(subject)}</h2>
        <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
        <p><strong>Organisation:</strong> ${escapeHtml(payload.organisation || "—")}</p>
        <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(payload.phone || "—")}</p>
        <p><strong>Free IT Health Check:</strong> ${payload.healthCheck ? "Yes" : "No"}</p>
        <hr style="border:0;border-top:1px solid #E4E9F0;margin:20px 0" />
        <p>${escapeHtml(payload.message).replace(/\n/g, "<br />")}</p>
      </div>`,
    });

    if (delivered) return { delivered: true };
  } catch (error) {
    console.error("[contact] Email provider failed:", error);
  }

  // No provider configured (or it failed): give the visitor a ready-to-send email.
  console.info("[contact] RESEND_API_KEY not configured — using mailto fallback.");
  return { delivered: false, mailto: mailtoLink(payload) };
}

export async function sendNewsletterSignup(email: string): Promise<SendResult> {
  const subject = "New newsletter sign-up";
  const text = `Please add ${email} to the Hive Tech IT tips list.`;

  try {
    const delivered = await sendViaResend({
      subject,
      text,
      replyTo: email,
      html: `<p>New newsletter sign-up: <strong>${escapeHtml(email)}</strong></p>`,
    });
    if (delivered) return { delivered: true };
  } catch (error) {
    console.error("[newsletter] Email provider failed:", error);
  }

  return {
    delivered: false,
    mailto: `mailto:${siteConfig.email}?subject=${encodeURIComponent("Add me to Hive Tech IT tips")}&body=${encodeURIComponent(`Please add ${email} to your IT tips list.`)}`,
  };
}
