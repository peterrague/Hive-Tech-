"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";

import { submitNewsletter } from "@/app/actions";
import { Input } from "@/components/ui/field";
import { initialFormState } from "@/lib/form-state";
import { cn } from "@/lib/utils";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label="Join the IT tips list"
      className="grid size-11 shrink-0 place-items-center rounded-lg bg-gold text-navy-deep transition-colors hover:bg-gold-soft disabled:opacity-60"
    >
      {pending ? (
        <span className="size-4 animate-spin rounded-full border-2 border-navy-deep/30 border-t-navy-deep" />
      ) : (
        <ArrowRight className="size-5" aria-hidden="true" />
      )}
    </button>
  );
}

export function NewsletterForm() {
  const [state, formAction] = useActionState(submitNewsletter, initialFormState);

  if (state.status === "success") {
    return (
      <div className="rounded-xl border border-white/15 bg-white/5 p-4 text-sm text-white/85">
        <p className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
          <span>{state.message}</span>
        </p>
        {state.mailto ? (
          <a
            href={state.mailto}
            className="mt-2 inline-block text-gold underline underline-offset-4 hover:text-gold-soft"
          >
            Open email to confirm
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-2" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address for IT tips
      </label>
      <div className="flex gap-2">
        <Input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.co.ke"
          className="border-white/15 bg-white/10 text-white placeholder:text-white/55 focus-visible:border-gold"
          required
        />
        <SubmitButton />
      </div>
      {state.status === "error" ? (
        <p className={cn("flex items-center gap-1.5 text-xs text-gold-soft")} role="alert">
          <Mail className="size-3.5" aria-hidden="true" /> {state.message}
        </p>
      ) : (
        <p className="text-xs text-white/55">A useful IT tip each month. No spam.</p>
      )}
    </form>
  );
}
