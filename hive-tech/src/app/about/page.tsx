import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  Cloud,
  Compass,
  Eye,
  HeartHandshake,
  Landmark,
  MapPin,
  ShieldAlert,
  Target,
  UsersRound,
} from "lucide-react";
import Link from "next/link";

import { HoneycombPattern } from "@/components/brand/honeycomb-pattern";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { healthCheckHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why Hive Tech exists: an accountable outsourced IT department for Kenyan SMEs, schools, clinics, SACCOs and NGOs. Mission, values, coverage and founders.",
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Accountability", text: "Every client has a named account manager, a written SLA and a monthly report." },
  { title: "Prevention over repair", text: "We monitor and maintain so problems are fixed before users notice them." },
  { title: "Security by default", text: "Least-privilege access, multi-factor authentication and tested backups for every client." },
  { title: "Plain language", text: "We explain technology in business terms and document everything we do." },
];

const founders = [
  { name: "Peter Rague", role: "Managing Director", focus: "Client relationships, accounts and finance" },
  { name: "Joseph Mosoti", role: "Technical Director", focus: "Infrastructure, security and service design" },
  { name: "Mukonzwa", role: "Founding Director", focus: "Operations, delivery and partnerships" },
];

const whyNow = [
  { icon: ShieldAlert, title: "Cyber threats are rising", text: "Kenya's national CERT detected 11.12 billion cyber threat events in the year to June 2026 — up 29% on the previous year. Weak patching and phishing awareness remain common causes." },
  { icon: Landmark, title: "Data protection is law", text: "The Data Protection Act, 2019 makes organisations accountable for the personal data they hold — including student, patient and member records. Education, health and financial-services processing is not exempt." },
  { icon: HeartHandshake, title: "AGPO opens public work", text: "AGPO reserves 30% of public procurement for youth-, women- and disability-owned enterprises, and ICT services are a reserved category. Hive is positioning to serve public institutions." },
  { icon: Cloud, title: "Cloud work needs care", text: "Microsoft 365, Google Workspace and hybrid access now need administration and security that a small office rarely has in-house." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Hive Tech"
        title="A whole IT team for organisations that cannot hire one."
        description="Hive Tech Consultancy Ltd is a Nairobi-based managed IT provider built around accountability: published prices, a written SLA, proactive monitoring and security from day one."
      >
        <Button asChild variant="gold" size="lg">
          <Link href={healthCheckHref}>
            Talk to us <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      {/* Mission & vision */}
      <section className="py-20 lg:py-28">
        <h2 className="sr-only">Our mission and vision</h2>
        <div className="container-hive grid gap-6 md:grid-cols-2">
          <Card className="h-full">
            <CardHeader>
              <span className="grid size-11 place-items-center rounded-xl bg-gold/15">
                <Target className="size-5 text-gold-deep" aria-hidden="true" />
              </span>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-gold-deep">Our mission</p>
              <CardTitle className="text-2xl">
                Reliable, secure, well-run technology for every growing Kenyan organisation.
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-slate-text">
              We do it through an accountable partner at a predictable monthly cost — so a
              school, clinic or SACCO can focus on its own work instead of worrying about IT.
            </CardContent>
          </Card>
          <Card className="h-full">
            <CardHeader>
              <span className="grid size-11 place-items-center rounded-xl bg-gold/15">
                <Eye className="size-5 text-gold-deep" aria-hidden="true" />
              </span>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-gold-deep">Our vision</p>
              <CardTitle className="text-2xl">
                East Africa&apos;s most trusted outsourced IT department by 2032.
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-slate-text">
              Trust is earned in small ways: answering the phone, documenting the network,
              reporting honestly and doing what we said we would do.
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Name */}
      <section className="relative overflow-hidden bg-navy py-20 text-white lg:py-24">
        <HoneycombPattern tone="dark" className="opacity-40" />
        <div className="container-hive relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Why &ldquo;Hive&rdquo;?</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Many specialists. One working system.
            </h2>
          </div>
          <div className="text-base leading-relaxed text-white/75">
            <p>
              A hive is many specialists working as one system. That is what you get with us:
              a service desk, network engineer, security specialist and account manager —
              instead of one overstretched technician who is unavailable half the time.
            </p>
            <p className="mt-5">
              Our work follows the same pattern: discover what you have, document it,
              secure it, monitor it and keep improving it. The honeycomb and circuit motif in
              our logo is a reminder that every part connects.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28">
        <div className="container-hive">
          <SectionHeading
            eyebrow="Core values"
            title="How we behave when nobody is watching."
            description="These are the four promises behind every retainer, project and conversation."
            align="center"
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ title, text }, index) => (
              <div key={title} className="border-t-2 border-gold pt-5">
                <h3 className="text-lg font-bold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-text">
                  {index === 0 ? text.replace("Every client", "Every client") : text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="bg-cloud py-20 lg:py-24">
        <div className="container-hive grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Where we work"
              title="Based in Nairobi, covering the surrounding counties."
              description="On-site support across Nairobi, Kiambu, Machakos and Kajiado from launch. Elsewhere in Kenya we can support you remotely or quote a project visit."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              {["Nairobi", "Kiambu", "Machakos", "Kajiado"].map((county) => (
                <span
                  key={county}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-navy"
                >
                  <MapPin className="size-4 text-gold-deep" aria-hidden="true" />
                  {county}
                </span>
              ))}
            </div>
          </div>
          <Card>
            <CardHeader>
              <Compass className="size-7 text-gold-deep" aria-hidden="true" />
              <CardTitle className="text-lg">A serviced office and a field kit</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-relaxed text-slate-text">
              <p>
                Remote monitoring and ticketing are at the centre of the service, backed by
                field technicians, a small secure store of spares and a test bench in Nairobi.
              </p>
              <p>
                Network cabling and electrical work on large installs is handled by vetted
                subcontractors under Hive supervision.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Founders */}
      <section className="py-20 lg:py-28">
        <div className="container-hive">
          <SectionHeading
            eyebrow="Founding team"
            title="The people accountable for the service."
            description="Founder profiles are being finalised. In the meantime, here is who you will be dealing with."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {founders.map((person, index) => (
              <Card key={person.name} className="text-center">
                <CardHeader className="items-center">
                  <span className="grid size-16 place-items-center rounded-full bg-navy/8 text-xl font-bold text-navy">
                    {person.name.charAt(0)}
                  </span>
                  <CardTitle className="mt-3 text-lg">{person.name}</CardTitle>
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-deep">
                    {person.role}
                  </p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-text">{person.focus}</p>
                  <p className="mt-3 text-xs text-slate-text">
                    {index === 2 ? "Full bio coming soon." : "Qualifications and bio coming soon."}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why now */}
      <section className="bg-cloud py-20 lg:py-28">
        <div className="container-hive">
          <SectionHeading
            eyebrow="Why now"
            title="Small organisations face enterprise-level problems."
            description="The threats, the law and the way we work have changed. Support has to change with them."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {whyNow.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-line bg-white p-6">
                <Icon className="size-6 text-gold-deep" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-text">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 flex items-center gap-2 text-xs text-slate-text">
            <Building2 className="size-4 shrink-0 text-gold-deep" aria-hidden="true" />
            <span>
              Registered as a private limited company in Kenya. AGPO and ICTA registrations are
              part of our launch plan — ask us for current status.
            </span>
            <UsersRound className="hidden size-4 shrink-0 text-gold-deep sm:block" aria-hidden="true" />
          </p>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
