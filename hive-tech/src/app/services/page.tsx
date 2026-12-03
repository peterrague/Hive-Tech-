import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ClipboardList,
  Cloud,
  Network,
  PackageCheck,
  ServerCog,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

import { CtaBanner } from "@/components/sections/cta-banner";
import { ComparisonTable } from "@/components/sections/comparison-table";
import { SlaTable } from "@/components/sections/sla-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { healthCheckHref, oneOffServices, siteConfig, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Managed IT subscriptions, projects, assessments, procurement and a written SLA framework for Kenyan SMEs, schools, clinics, SACCOs and NGOs.",
  alternates: { canonical: "/services" },
};

const included = [
  "Remote service desk, ticketing and escalation",
  "Proactive patching and endpoint protection",
  "Microsoft 365 / Google Workspace administration",
  "Backup monitoring and restore testing",
  "Network and firewall monitoring (Business and Premium)",
  "Asset register and lifecycle plan (Business and Premium)",
  "Scheduled on-site visits and emergency call-outs",
  "Named account manager, reports and reviews",
];

const slaNotes = [
  "Targets are agreed and signed at onboarding; they are response times, not resolution guarantees.",
  "Resolution can depend on third-party providers, hardware availability and client access.",
  "We aim to meet response targets on at least 95% of tickets, and report on it monthly.",
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Your whole IT function, packaged for a small organisation."
        description="Choose a monthly retainer, bring us in for a one-off project, or start with an assessment. Everything is documented, monitored and covered by a written SLA."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="gold" size="lg" className="w-full sm:w-auto">
            <Link href={healthCheckHref}>
              Book Free IT Health Check <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </PageHero>

      {/* Managed IT */}
      <section id="managed-it" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-hive">
          <SectionHeading
            eyebrow="Managed IT subscriptions"
            title="A clear monthly fee. A team behind it."
            description="Three tiers cover organisations from a 5-person office to a 60-person multi-site operation. Everything below is included at the stated level — no hidden support charges."
          />
          <div className="mt-12">
            <ComparisonTable />
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="rounded-2xl border border-line bg-cloud p-7">
              <h3 className="text-lg font-bold text-navy">What every retainer includes</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-navy/85">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <Card>
              <CardHeader>
                <ServerCog className="size-7 text-gold-deep" aria-hidden="true" />
                <CardTitle className="mt-2 text-lg">Above 60 users?</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-slate-text">
                We quote custom retainers at roughly <strong className="text-navy">KES 1,800–2,200 per user per month</strong>.
                Hardware, software licences and internet charges are always billed separately.
                <Link href="/pricing" className="mt-4 inline-flex items-center gap-1.5 font-semibold text-gold-deep hover:gap-2.5">
                  Read pricing notes <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="scroll-mt-24 bg-cloud py-20 lg:py-28">
        <div className="container-hive">
          <SectionHeading
            eyebrow="Projects & one-off services"
            title="Need something done once, done properly?"
            description="We scope the work, give you an indicative price, install it and leave you with documentation — not a mystery box."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {oneOffServices.map((service) => (
              <div key={service.name} className="rounded-xl border border-line bg-white p-6">
                <h3 className="text-base font-bold text-navy">{service.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-text">{service.scope}</p>
                <p className="mt-4 border-t border-line pt-4 text-xs font-semibold text-gold-deep">
                  {service.price}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { icon: ClipboardList, title: "Assessment first", text: "A written audit of devices, network, security, backups and cloud — with priorities. The fee is credited if you sign a retainer." },
              { icon: Network, title: "Installed and documented", text: "Cabling, Wi-Fi, switches, firewalls, servers and cloud identity, with network maps and configuration notes you own." },
              { icon: Cloud, title: "Cloud that behaves", text: "Email, files and identity moved to Microsoft 365 or Google Workspace, with access controls and MFA set up correctly." },
            ].map(({ icon: Icon, title, text }) => (
              <Card key={title}>
                <CardHeader>
                  <Icon className="size-6 text-gold-deep" aria-hidden="true" />
                  <CardTitle className="mt-2 text-lg">{title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-slate-text">{text}</CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-5 rounded-2xl bg-navy p-8 text-white md:flex-row md:items-center md:justify-between">
            <div className="flex gap-4">
              <PackageCheck className="size-8 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-bold">Procurement & hardware resale</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
                  We source laptops, networking gear, firewalls and licensed software through
                  authorised Kenyan distributors, add a 10–15% margin, and handle installation,
                  warranty tracking and safe disposal. You get the right specification, not just
                  the cheapest box.
                </p>
              </div>
            </div>
            <Button asChild variant="gold" className="shrink-0">
              <Link href={healthCheckHref}>Ask for a quote</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* SLA */}
      <section id="sla" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-hive">
          <SectionHeading
            eyebrow="Service levels"
            title="Response targets in writing, not promises in a pitch."
            description="Every subscription runs under a signed SLA. Final targets are agreed at onboarding; this is the framework we start from."
          />
          <div className="mt-12">
            <SlaTable />
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-[1fr_1fr]">
            <div className="rounded-xl border border-line bg-white p-6">
              <h3 className="flex items-center gap-2 font-bold text-navy">
                <ShieldCheck className="size-5 text-gold-deep" aria-hidden="true" />
                How we handle escalation
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-text">
                Level 1 service desk → Level 2 network, systems or security engineer →
                Level 3 approved vendor or manufacturer support. Every change is logged against
                a ticket, so you can see what happened and why.
              </p>
            </div>
            <ul className="space-y-3 rounded-xl border border-line bg-cloud p-6">
              {slaNotes.map((note) => (
                <li key={note} className="flex gap-2.5 text-sm text-navy/85">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  {note}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8 text-sm text-slate-text">
            Want the full service description or help with a tender?{" "}
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4">
              Chat with us on WhatsApp
            </a>{" "}
            or email {siteConfig.email}.
          </p>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
