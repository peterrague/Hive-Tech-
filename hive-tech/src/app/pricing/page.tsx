import type { Metadata } from "next";
import {
  ArrowRight,
  CircleAlert,
  FileCheck2,
  Info,
  MessageCircle,
  ReceiptText,
  UsersRound,
} from "lucide-react";
import Link from "next/link";

import { CtaBanner } from "@/components/sections/cta-banner";
import { ComparisonTable } from "@/components/sections/comparison-table";
import { PageHero } from "@/components/sections/page-hero";
import { PricingCards } from "@/components/sections/pricing-cards";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { healthCheckHref, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Published managed IT prices in Kenya: Hive Essentials KES 20,000, Business KES 55,000 and Premium KES 110,000 per month. Full tier comparison and terms.",
  alternates: { canonical: "/pricing" },
};

const notes = [
  { icon: ReceiptText, title: "Prices exclude VAT", text: "All monthly fees are shown in Kenya shillings, excluding VAT." },
  { icon: CircleAlert, title: "Hardware and licences are separate", text: "Devices, software licences and internet charges are billed separately from your retainer." },
  { icon: UsersRound, title: "Above 60 users", text: "We prepare a custom quote at roughly KES 1,800–2,200 per user per month." },
  { icon: FileCheck2, title: "12-month agreements", text: "Save 5% when you prepay annually. Annual reviews are linked to inflation and tool costs." },
  { icon: Info, title: "Onboarding fee", text: "Normally one month's retainer — waived for our first 10 clients while we build references." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Published prices. No sales-call wall."
        description="Three managed IT tiers for organisations with up to 60 users. See exactly what is included, what costs extra, and how to get started."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="gold" size="lg" className="w-full sm:w-auto">
            <Link href={healthCheckHref}>
              Book Free IT Health Check <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" /> Ask a question on WhatsApp
            </a>
          </Button>
        </div>
      </PageHero>

      <section className="py-16 lg:py-24">
        <div className="container-hive">
          <SectionHeading
            eyebrow="The tiers"
            title="Pick the level that fits your organisation."
            description="Every tier includes a service desk, patching, cloud admin, backup monitoring and reporting. Move up for faster response, broader monitoring and more on-site time."
            align="center"
          />
          <div className="mt-12">
            <PricingCards />
          </div>
        </div>
      </section>

      <section className="bg-cloud py-20 lg:py-24">
        <div className="container-hive">
          <SectionHeading
            eyebrow="Full comparison"
            title="Every line, side by side."
            description="Scroll horizontally on smaller screens to see all three tiers. If you are unsure which fits, the free health check will point you to the right one."
          />
          <div className="mt-10">
            <ComparisonTable />
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container-hive grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="The fine print, in plain language"
              title="What to know before you sign."
              description="We would rather answer these now than surprise you on the first invoice."
            />
            <div className="mt-9 space-y-4">
              {notes.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-4 rounded-xl border border-line bg-white p-5">
                  <Icon className="mt-0.5 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <h3 className="font-bold text-navy">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-text">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="h-fit rounded-2xl bg-navy p-8 text-white lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Assessment credit</p>
            <h3 className="mt-3 text-2xl font-bold">Start with a clear picture.</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              An IT &amp; security assessment costs KES 25,000–75,000. Sign a retainer and that
              fee is credited against your first three months. The free 30-minute health check
              comes first — with no obligation.
            </p>
            <div className="mt-7 space-y-3">
              <Button asChild variant="gold" className="w-full">
                <Link href={healthCheckHref}>Book the free health check</Link>
              </Button>
              <Button asChild variant="outlineLight" className="w-full">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" /> Chat on WhatsApp
                </a>
              </Button>
            </div>
            <p className="mt-6 text-xs text-white/55">
              Still deciding? <Link href="/faq" className="underline underline-offset-4 hover:text-white">Read the FAQs</Link>.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Not sure which tier fits?"
        description="Tell us your team size and what keeps breaking. We'll suggest a starting point in the first 30 minutes — free, and with no obligation."
      />
    </>
  );
}
