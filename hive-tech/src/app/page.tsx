import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileText,
  Handshake,
  HeartPulse,
  Landmark,
  LockKeyhole,
  Network,
  School,
  ServerCog,
  ShieldCheck,
  TrendingUp,
  UserRound,
  Wrench,
} from "lucide-react";
import Link from "next/link";

import { HoneycombPattern } from "@/components/brand/honeycomb-pattern";
import { Logo } from "@/components/brand/logo";
import { Reveal } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PricingCards } from "@/components/sections/pricing-cards";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { healthCheckHref, siteConfig } from "@/lib/site";

const trustSignals = [
  { icon: BadgeCheck, label: "Published prices" },
  { icon: FileText, label: "Written SLA" },
  { icon: Clock3, label: "30-min critical response" },
  { icon: UserRound, label: "Named account manager" },
];

const problems = [
  {
    icon: Clock3,
    title: "Downtime you cannot plan for",
    text: "A machine fails, email stops or the network drops — and nobody is accountable for getting things back on track.",
  },
  {
    icon: LockKeyhole,
    title: "Security left to chance",
    text: "No MFA, late patches and backups nobody has tested. Small organisations carry the same threats as big ones.",
  },
  {
    icon: FileText,
    title: "No one knows how it works",
    text: "Passwords, licences and network details live in someone's head. When that person leaves, so does the knowledge.",
  },
];

const services = [
  {
    icon: ServerCog,
    title: "Managed IT subscriptions",
    text: "A whole IT team on a fixed monthly fee: service desk, monitoring, security, cloud admin, on-site visits and reports.",
    href: "/services#managed-it",
    linkLabel: "Learn more about managed IT subscriptions",
  },
  {
    icon: Wrench,
    title: "Projects & installations",
    text: "Office setups, cabling, networks, cloud migrations, backup and disaster recovery — specified, installed and documented.",
    href: "/services#projects",
    linkLabel: "Learn more about projects and installations",
  },
  {
    icon: ClipboardCheck,
    title: "IT assessments & consulting",
    text: "A clear picture of what you have, what is risky and what to do first — in plain language, with priorities.",
    href: "/services#projects",
    linkLabel: "Learn more about IT assessments",
  },
];

const differentiators = [
  { icon: BadgeCheck, title: "Published prices", text: "Three clear tiers from KES 20,000/month. Budget properly without sitting through a sales call." },
  { icon: TrendingUp, title: "Enterprise practice, small-office pricing", text: "Ticketing, monitoring, documented configurations and response targets — sized for 5–60 staff." },
  { icon: UserRound, title: "A named account manager", text: "One person who knows your organisation, joins your reviews and owns the relationship." },
  { icon: Clock3, title: "30-minute critical response", text: "A written SLA with P1–P4 targets, not a vague promise to 'get back to you'." },
  { icon: ShieldCheck, title: "Sector-aware compliance", text: "Practical data-protection practices for schools, clinics, SACCOs and NGOs." },
  { icon: Handshake, title: "AGPO-ready", text: "Positioned to support public institutions through reserved ICT procurement and tenders." },
];

const steps = [
  { number: "01", title: "Free Health Check", text: "30 minutes, on site or by call, using a simple checklist. No obligation." },
  { number: "02", title: "Paid Assessment", text: "KES 25,000–75,000 audit of devices, network, security, backups and cloud." },
  { number: "03", title: "Proposal & SLA", text: "A fixed tier, agreed response targets and a written onboarding plan." },
  { number: "04", title: "Onboarding", text: "4–6 weeks to document, secure and monitor your systems before go-live." },
];

const sectors = [
  { icon: School, label: "Schools & colleges", text: "Labs, student data, exams and fee systems." },
  { icon: HeartPulse, label: "Clinics & pharmacies", text: "Patient records, billing and clinical uptime." },
  { icon: Landmark, label: "SACCOs", text: "Core systems, branches and security audits." },
  { icon: Briefcase, label: "Professional firms", text: "Confidential files, email and secure remote access." },
  { icon: Handshake, label: "NGOs", text: "Donor compliance, multi-site networks and cloud." },
  { icon: Building, label: "Public institutions", text: "Maintenance contracts, installs and AGPO tenders." },
];

const values = [
  { title: "Accountability", text: "A named account manager, a written SLA and a monthly report for every client." },
  { title: "Prevention over repair", text: "We monitor and maintain so problems get fixed before your team notices them." },
  { title: "Security by default", text: "Least-privilege access, MFA and tested backups from the first day." },
  { title: "Plain language", text: "We explain technology in business terms and document everything we do." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-deep">
        <HoneycombPattern tone="dark" className="opacity-50" />
        <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-gold/8 blur-3xl" />
        <div className="container-hive relative grid gap-14 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
          <div>
            <Logo variant="light" className="w-44" priority />
            <p className="mt-9 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-soft">
              Managed IT for Kenyan organisations
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Your outsourced IT department.{" "}
              <span className="text-gold">Published prices. Written SLA.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
              {siteConfig.tagline} We give growing organisations a whole IT team —
              monitoring, security, support and accountability — for a fixed monthly fee.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="gold" size="lg" className="w-full sm:w-auto">
                <Link href={healthCheckHref}>
                  Book Free IT Health Check <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outlineLight" size="lg" className="w-full sm:w-auto">
                <Link href="/pricing">See Pricing</Link>
              </Button>
            </div>
            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/60">
              <span>No obligation</span>
              <span aria-hidden="true">·</span>
              <span>Schools, clinics, SACCOs & NGOs</span>
              <span aria-hidden="true">·</span>
              <span>{siteConfig.location}</span>
            </p>
          </div>

          <div>
            <div className="relative mx-auto w-full max-w-md rounded-3xl border border-white/15 bg-white/[0.06] p-7 backdrop-blur-sm lg:mx-0">
              <div className="flex items-center justify-between border-b border-white/15 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold-soft">
                    The Hive standard
                  </p>
                  <p className="mt-1 text-lg font-bold text-white">IT you can actually plan for</p>
                </div>
                <Network className="size-8 shrink-0 text-gold" aria-hidden="true" />
              </div>
              <ul className="mt-5 space-y-4">
                {[
                  ["Response targets in writing", "P1–P4, agreed at onboarding"],
                  ["One named account manager", "Monthly reports and quarterly reviews"],
                  ["Security from day one", "MFA, patching and tested backups"],
                  ["One predictable monthly fee", "No surprise break-fix bills"],
                ].map(([title, detail]) => (
                  <li key={title} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-white">{title}</p>
                      <p className="text-xs text-white/60">{detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl bg-navy/70 p-4 text-xs leading-relaxed text-white/70">
                <strong className="text-white">First 10 clients:</strong> onboarding fee waived
                (normally one month&apos;s retainer).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="Why organisations choose Hive Tech" className="border-b border-line bg-white">
        <div className="container-hive grid grid-cols-2 gap-5 py-8 lg:grid-cols-4">
          {trustSignals.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3">
              <Icon className="size-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <span className="text-sm font-semibold text-navy">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 lg:py-28">
        <div className="container-hive">
          <Reveal>
            <SectionHeading
              eyebrow="The problem"
              title="Break-fix IT leaves you exposed."
              description="Most growing organisations rely on an occasional technician who turns up after something breaks. The result is avoidable downtime, weak security and no documentation of your own systems."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {problems.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <Card className="h-full">
                  <CardHeader>
                    <span className="grid size-11 place-items-center rounded-xl bg-gold/15">
                      <Icon className="size-5 text-gold-deep" aria-hidden="true" />
                    </span>
                    <CardTitle className="mt-3 text-lg">{title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed text-slate-text">{text}</CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="bg-cloud py-20 lg:py-28">
        <div className="container-hive grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="The solution"
              title="One accountable IT team. One predictable fee."
              description="Hive Tech becomes your IT department: a remote service desk, field technicians, proactive monitoring, cybersecurity, cloud administration and asset management — all under a signed Service Level Agreement."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="navy">
                <Link href="/services">See how it works <ArrowRight aria-hidden="true" /></Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/pricing">Compare the tiers</Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="relative rounded-2xl bg-navy p-8 text-white shadow-xl">
              <HoneycombPattern tone="dark" className="opacity-25" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                  Included every month
                </p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {[
                    "Remote service desk & ticketing",
                    "Patching & endpoint protection",
                    "Microsoft 365 / Workspace admin",
                    "Backup monitoring & restore tests",
                    "Network & firewall monitoring",
                    "Documented assets & configurations",
                    "Scheduled on-site visits",
                    "Monthly report & review",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-7 border-t border-white/15 pt-5 text-xs text-white/60">
                  Final scope depends on your tier. Hardware, licences and internet are billed separately.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services overview */}
      <section className="py-20 lg:py-28">
        <div className="container-hive">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Three ways to get your IT under control."
              description="Start with an assessment or a project, then move to a monthly retainer — or begin with managed support straight away."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map(({ icon: Icon, title, text, href, linkLabel }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <Card className="h-full transition-shadow hover:shadow-[0_18px_40px_-28px_rgba(14,31,61,0.5)]">
                  <CardHeader>
                    <span className="grid size-12 place-items-center rounded-xl bg-navy/8">
                      <Icon className="size-6 text-navy" aria-hidden="true" />
                    </span>
                    <CardTitle className="mt-3">{title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex h-full flex-col">
                    <p className="flex-1 text-sm leading-relaxed text-slate-text">{text}</p>
                    <Link
                      href={href}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-deep hover:gap-2.5"
                    >
                      {linkLabel} <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="bg-cloud py-20 lg:py-28">
        <div className="container-hive">
          <Reveal>
            <SectionHeading
              eyebrow="Published pricing"
              title="Know the number before you call us."
              description="Three straightforward tiers for organisations with up to 60 users. No 'contact us for a quote' wall."
              align="center"
            />
          </Reveal>
          <div className="mt-14">
            <PricingCards />
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-base font-bold text-navy underline decoration-gold decoration-2 underline-offset-8 hover:text-gold-deep"
            >
              View full comparison and pricing notes <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Hive */}
      <section className="py-20 lg:py-28">
        <div className="container-hive">
          <Reveal>
            <SectionHeading
              eyebrow="Why Hive Tech"
              title="Built for organisations too small for an IT department, too important for guesswork."
              description="Large integrators rarely serve small offices. Freelance technicians offer no SLA, monitoring or cover. Hive sits in the gap."
            />
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={(index % 3) * 0.07}>
                <div className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold/15">
                    <Icon className="size-5 text-gold-deep" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-bold text-navy">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-text">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-cloud py-20 lg:py-28">
        <div className="container-hive">
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              title="From first conversation to fully supported in four steps."
              description="A clear path with no surprises — and no obligation until you have seen the assessment and the SLA."
              align="center"
            />
          </Reveal>
          <div className="relative mt-14">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-line md:block" aria-hidden="true" />
            <ol className="relative grid gap-8 md:grid-cols-4 md:gap-5">
              {steps.map((step, index) => (
                <li key={step.number} className="relative text-center">
                  <Reveal delay={index * 0.08}>
                    <span className="mx-auto grid size-14 place-items-center rounded-full border-2 border-gold bg-cloud text-sm font-bold text-gold-deep">
                      {step.number}
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-navy">{step.title}</h3>
                    <p className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-slate-text">
                      {step.text}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="gold" size="lg">
              <Link href={healthCheckHref}>
                Start with the free health check <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-20 lg:py-28">
        <div className="container-hive">
          <Reveal>
            <SectionHeading
              eyebrow="Who we serve"
              title="IT that understands your sector."
              description="From computer labs to patient records and member systems, we know that different organisations have different risks — and different rules."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map(({ icon: Icon, label, text }, index) => (
              <Reveal key={label} delay={(index % 3) * 0.06}>
                <div className="flex h-full gap-4 rounded-xl border border-line bg-white p-5">
                  <Icon className="size-6 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <h3 className="font-bold text-navy">{label}</h3>
                    <p className="mt-1 text-sm text-slate-text">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-line bg-white py-20 lg:py-24">
        <div className="container-hive">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="Four values you can hold us to."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ title, text }, index) => (
              <Reveal key={title} delay={index * 0.06}>
                <div className="h-full border-t-2 border-gold pt-5">
                  <h3 className="text-lg font-bold text-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-text">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
