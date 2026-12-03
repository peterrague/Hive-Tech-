import type { Metadata } from "next";

import { PageHero } from "@/components/sections/page-hero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Hive Tech Consultancy privacy policy placeholder.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="This is a short placeholder policy. Replace it with a full, reviewed privacy policy before collecting real client data at scale."
      />
      <section className="py-16 lg:py-24">
        <article className="container-hive max-w-3xl space-y-8 text-sm leading-relaxed text-slate-text">
          <div>
            <h2 className="text-xl font-bold text-navy">What we collect</h2>
            <p className="mt-3">
              When you submit a form, we collect the details you provide — such as your name,
              organisation, email address, phone number and message — so we can respond to
              your enquiry.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-navy">How we use it</h2>
            <p className="mt-3">
              We use your information to respond to your request, schedule an IT health check,
              prepare a proposal or follow up on a service enquiry. We do not sell your
              personal data.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-navy">Email and third-party services</h2>
            <p className="mt-3">
              If an email provider such as Resend is configured, your form submission may be
              processed through that service to deliver the message. We only keep information
              for as long as it is needed to respond and manage the relationship.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-navy">Your rights</h2>
            <p className="mt-3">
              You can ask us to access, correct or delete the personal information you have
              sent us by emailing{" "}
              <a href={`mailto:${siteConfig.email}`} className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4">
                {siteConfig.email}
              </a>.
            </p>
          </div>
          <p className="rounded-xl border border-line bg-cloud p-4 text-xs">
            <strong className="text-navy">Note:</strong> This page is a practical placeholder, not legal advice.
            Have a Kenyan advocate review your final privacy notice before launch.
          </p>
        </article>
      </section>
    </>
  );
}
