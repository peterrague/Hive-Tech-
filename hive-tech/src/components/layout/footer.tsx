import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { HoneycombPattern } from "@/components/brand/honeycomb-pattern";
import { Logo } from "@/components/brand/logo";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { Badge } from "@/components/ui/badge";
import { navigation, siteConfig, whatsappUrl } from "@/lib/site";

const footerServices = [
  { label: "Managed IT subscriptions", href: "/services#managed-it" },
  { label: "Projects & installations", href: "/services#projects" },
  { label: "IT assessments", href: "/services#projects" },
  { label: "Pricing comparison", href: "/pricing" },
  { label: "SLA framework", href: "/services#sla" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      <HoneycombPattern tone="dark" className="opacity-35" />
      <div className="container-hive relative py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo variant="light" className="w-56" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">
              {siteConfig.tagline} Your accountable outsourced IT department for
              growing Kenyan organisations.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge variant="light">AGPO-ready</Badge>
              <Badge variant="light">Nairobi-based</Badge>
              <Badge variant="light">Written SLAs</Badge>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gold">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/privacy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gold">What we do</h2>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              {footerServices.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gold">Talk to us</h2>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{siteConfig.location}<br />{siteConfig.coverage}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={siteConfig.phoneHref} className="hover:text-white">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold hover:text-gold-soft"
            >
              WhatsApp us <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-white/15 pt-10 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <h2 className="text-base font-bold">Get one useful IT tip each month</h2>
            <p className="mt-1 text-sm text-white/65">
              Short, plain-language advice for busy owners and managers.
            </p>
          </div>
          <div className="md:justify-self-end md:w-full md:max-w-md">
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Prices exclude VAT · Hardware and licences billed separately</p>
        </div>
      </div>
    </footer>
  );
}
