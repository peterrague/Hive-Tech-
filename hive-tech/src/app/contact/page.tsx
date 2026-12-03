import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { siteConfig, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free 30-minute IT health check with Hive Tech. Reach us by WhatsApp, phone, email or contact form in Nairobi, Kenya.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your IT."
        description="Book a free 30-minute health check, ask a question, or tell us what keeps breaking. You can reach us on WhatsApp, phone or email — whichever is easier."
      />

      <section className="py-16 lg:py-24">
        <div className="container-hive grid gap-12 lg:grid-cols-[1fr_0.72fr] lg:gap-16">
          <div>
            <div className="mb-8 rounded-xl border border-gold/35 bg-gold/8 p-5 text-sm text-navy">
              <strong>Free 30-minute IT Health Check.</strong>{" "}
              <span className="text-slate-text">
                We&apos;ll look at your devices, network, backups and security and tell you
                the first three things to fix — no obligation.
              </span>
            </div>
            <ContactForm />
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl bg-navy p-7 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Fastest way</p>
              <h2 className="mt-3 text-2xl font-bold">Chat with us on WhatsApp.</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Most of our first conversations happen on WhatsApp. Send a quick message and we&apos;ll
                reply with a useful next step.
              </p>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0B7A37] font-bold text-white transition-colors hover:bg-[#09662F]"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                {siteConfig.whatsappDisplay}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-2xl border border-line bg-white p-7 shadow-[0_2px_16px_-8px_rgba(14,31,61,0.18)]">
              <h2 className="text-lg font-bold text-navy">Other ways to reach us</h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex gap-4">
                  <Phone className="mt-0.5 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy">Phone</p>
                    <a href={siteConfig.phoneHref} className="text-slate-text hover:text-navy">
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-0.5 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy">Email</p>
                    <a href={`mailto:${siteConfig.email}`} className="text-slate-text hover:text-navy">
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy">Location</p>
                    <p className="text-slate-text">
                      {siteConfig.location}
                      <br />
                      {siteConfig.coverage}
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-0.5 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy">Operating hours</p>
                    <p className="text-slate-text">{siteConfig.hours}</p>
                    <p className="text-slate-text">{siteConfig.premiumHours}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-cloud p-6 text-sm text-slate-text">
              <strong className="text-navy">For tenders and procurement:</strong> include your
              deadline, scope and required documents in the message field. We can share company
              information and service descriptions on request.
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

// these contact details are stored in the database
