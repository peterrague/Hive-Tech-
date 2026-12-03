"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRight, CheckCircle2, CircleAlert, MessageCircle } from "lucide-react";

import { submitContact } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { initialFormState } from "@/lib/form-state";
import { siteConfig, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="gold" size="lg" disabled={pending} className="w-full sm:w-auto">
      {pending ? "Sending…" : "Send my message"}
      {!pending ? <ArrowRight aria-hidden="true" /> : null}
    </Button>
  );
}

function FieldError({ id, errors }: { id: string; errors?: string[] }) {
  if (!errors?.length) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
      <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
      {errors[0]}
    </p>
  );
}

export function ContactForm({ defaultHealthCheck = false }: { defaultHealthCheck?: boolean }) {
  const [state, formAction] = useActionState(submitContact, initialFormState);
  const [healthCheck, setHealthCheck] = useState(defaultHealthCheck);

  useEffect(() => {
    if (
      !defaultHealthCheck &&
      new URLSearchParams(window.location.search).get("interest") === "health-check"
    ) {
      setHealthCheck(true);
    }
  }, [defaultHealthCheck]);

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-gold/40 bg-gold/8 p-8" aria-live="polite">
        <CheckCircle2 className="size-10 text-gold-deep" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-bold text-navy">Thank you — we have your details.</h2>
        <p className="mt-3 leading-relaxed text-slate-text">{state.message}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {state.mailto ? (
            <Button asChild variant="navy">
              <a href={state.mailto}>Open email to send</a>
            </Button>
          ) : null}
          <Button asChild variant="outline">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" /> Chat on WhatsApp
            </a>
          </Button>
        </div>
        <p className="mt-5 text-xs text-slate-text">
          Need a faster answer? Call or WhatsApp {siteConfig.whatsappDisplay}, Mon–Fri 8am–6pm.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {state.status === "error" && !state.fieldErrors ? (
        <p role="alert" className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-800">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {state.message}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name *</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Jane Wanjiku"
            aria-invalid={Boolean(state.fieldErrors?.name)}
            aria-describedby={state.fieldErrors?.name ? "name-error" : undefined}
            className="mt-2"
            required
          />
          <FieldError id="name-error" errors={state.fieldErrors?.name} />
        </div>
        <div>
          <Label htmlFor="organisation">Organisation</Label>
          <Input
            id="organisation"
            name="organisation"
            autoComplete="organization"
            placeholder="e.g. Riverside Academy"
            className="mt-2"
          />
          <FieldError id="organisation-error" errors={state.fieldErrors?.organisation} />
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="jane@organisation.co.ke"
            aria-invalid={Boolean(state.fieldErrors?.email)}
            aria-describedby={state.fieldErrors?.email ? "email-error" : undefined}
            className="mt-2"
            required
          />
          <FieldError id="email-error" errors={state.fieldErrors?.email} />
        </div>
        <div>
          <Label htmlFor="phone">Phone / WhatsApp</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+254 7XX XXX XXX"
            aria-invalid={Boolean(state.fieldErrors?.phone)}
            aria-describedby={state.fieldErrors?.phone ? "phone-error" : undefined}
            className="mt-2"
          />
          <FieldError id="phone-error" errors={state.fieldErrors?.phone} />
        </div>
      </div>

      <div>
        <Label htmlFor="message">How can we help? *</Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us about your organisation and what you need from your IT…"
          aria-invalid={Boolean(state.fieldErrors?.message)}
          aria-describedby={state.fieldErrors?.message ? "message-error" : undefined}
          className="mt-2"
          required
        />
        <FieldError id="message-error" errors={state.fieldErrors?.message} />
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-cloud/70 p-4">
        <input
          type="checkbox"
          id="healthCheck"
          name="healthCheck"
          checked={healthCheck}
          onChange={(event) => setHealthCheck(event.target.checked)}
          className="mt-0.5 size-5 shrink-0 accent-[#F5A524]"
        />
        <span className="text-sm leading-relaxed text-navy">
          <strong>I want a free 30-minute IT Health Check.</strong>
          <span className="block text-slate-text">
            No obligation — we&apos;ll tell you what we find and what to fix first.
          </span>
        </span>
      </label>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <SubmitButton />
        <p className="text-xs text-slate-text">
          We reply within one working day. Prefer WhatsApp?{" "}
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("font-semibold text-navy underline underline-offset-4 hover:text-gold-deep")}
          >
            Chat now
          </a>
        </p>
      </div>
    </form>
  );
}
