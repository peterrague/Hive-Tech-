/**
 * Single source of truth for public-facing company details.
 * Replace placeholders in .env.local / here before going live.
 */
export const siteConfig = {
  name: "Hive Tech Consultancy Ltd",
  shortName: "Hive Tech",
  tagline: "Technology that keeps your business moving.",
  description:
    "Hive Tech is the accountable outsourced IT department for Kenyan SMEs, schools, clinics, SACCOs and NGOs. Published prices, written SLAs, proactive monitoring and security from day one.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hivetech.co.ke",
  email: "hello@hivetech.co.ke",
  phoneDisplay: "+254 717 875 884",
  phoneHref: "tel:+254717875884",
  whatsappDisplay: "+254 717 875 884",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "254717875884",
  location: "Nairobi, Kenya",
  coverage: "Nairobi · Kiambu · Machakos · Kajiado",
  hours: "Mon–Fri, 8am–6pm",
  premiumHours: "Premium clients: Mon–Sat, 7am–8pm",
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
] as const;

export const healthCheckHref = "/contact?interest=health-check";

const whatsappGreeting =
  "Hi Hive Tech, I'd like to speak about managed IT support for my organisation.";

export function whatsappUrl(message: string = whatsappGreeting) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type TierKey = "essentials" | "business" | "premium";

export type Tier = {
  key: TierKey;
  name: string;
  price: number;
  users: string;
  summary: string;
  desk: string;
  visits: string;
  p1: string;
  backup: string;
  monitoring: string;
  assets: string;
  security: string;
  reporting: string;
  highlights: string[];
};

export const tiers: Tier[] = [
  {
    key: "essentials",
    name: "Hive Essentials",
    price: 20000,
    users: "Up to 10 users",
    summary: "The dependable basics for a small office that needs IT to simply work.",
    desk: "Mon–Fri, 8am–6pm",
    visits: "1 per month",
    p1: "1 hour",
    backup: "Backup monitoring",
    monitoring: "—",
    assets: "—",
    security: "Basic hardening",
    reporting: "Quarterly report",
    highlights: [
      "Remote service desk, Mon–Fri",
      "Patch & antivirus management",
      "Microsoft 365 / Google Workspace admin",
      "1 scheduled on-site visit per month",
    ],
  },
  {
    key: "business",
    name: "Hive Business",
    price: 55000,
    users: "11–30 users",
    summary: "For growing teams that cannot afford downtime or weak security.",
    desk: "Mon–Fri, 8am–6pm",
    visits: "2 per month",
    p1: "30 minutes",
    backup: "Backup monitoring + quarterly restore test",
    monitoring: "Network & firewall",
    assets: "Asset register & lifecycle plan",
    security: "Standard hardening, MFA, scans",
    reporting: "Monthly report",
    highlights: [
      "30-minute critical response",
      "Network, firewall & backup monitoring",
      "Quarterly restore test",
      "Monthly service report",
    ],
  },
  {
    key: "premium",
    name: "Hive Premium",
    price: 110000,
    users: "31–60 users or multi-site",
    summary: "A full IT function for multi-site organisations with higher stakes.",
    desk: "Mon–Sat, 7am–8pm",
    visits: "Weekly",
    p1: "30 minutes",
    backup: "Backup monitoring + monthly restore test",
    monitoring: "Network & firewall",
    assets: "Asset register & lifecycle plan",
    security: "Full hardening, MFA, vulnerability scans",
    reporting: "Monthly report + quarterly strategy review",
    highlights: [
      "Extended cover: Mon–Sat, 7am–8pm",
      "Weekly on-site visits",
      "Monthly restore test",
      "Quarterly strategy review",
    ],
  },
];

export const comparisonRows: { label: string; values: Record<TierKey, string> }[] = [
  { label: "Monthly fee (excl. VAT)", values: { essentials: "KES 20,000", business: "KES 55,000", premium: "KES 110,000" } },
  { label: "Users covered", values: { essentials: "Up to 10", business: "11–30", premium: "31–60 or multi-site" } },
  { label: "Remote service desk", values: { essentials: "Mon–Fri, 8am–6pm", business: "Mon–Fri, 8am–6pm", premium: "Mon–Sat, 7am–8pm" } },
  { label: "Scheduled on-site visits", values: { essentials: "1 per month", business: "2 per month", premium: "Weekly" } },
  { label: "Critical (P1) response", values: { essentials: "1 hour", business: "30 minutes", premium: "30 minutes" } },
  { label: "Patching & endpoint protection", values: { essentials: "Yes", business: "Yes", premium: "Yes" } },
  { label: "Microsoft 365 / Google Workspace admin", values: { essentials: "Yes", business: "Yes", premium: "Yes" } },
  { label: "Backup monitoring", values: { essentials: "Yes", business: "Yes + quarterly restore test", premium: "Yes + monthly restore test" } },
  { label: "Network & firewall monitoring", values: { essentials: "—", business: "Yes", premium: "Yes" } },
  { label: "IT asset register & lifecycle plan", values: { essentials: "—", business: "Yes", premium: "Yes" } },
  { label: "Security hardening, MFA & vulnerability scans", values: { essentials: "Basic", business: "Standard", premium: "Full" } },
  { label: "Reporting & review", values: { essentials: "Quarterly report", business: "Monthly report", premium: "Monthly + quarterly strategy review" } },
];

export const slaRows = [
  { code: "P1", name: "Critical", example: "Business-wide outage or critical system down", response: "30 minutes", escalation: "Immediate" },
  { code: "P2", name: "High", example: "A department or essential service affected", response: "1 hour", escalation: "Priority" },
  { code: "P3", name: "Medium", example: "One user or a non-critical service", response: "4 business hours", escalation: "As required" },
  { code: "P4", name: "Low", example: "Routine request, advice, planned task", response: "1 business day", escalation: "Standard queue" },
] as const;

export const oneOffServices = [
  { name: "IT & security assessment", scope: "Audit of devices, network, security, backups and cloud; written report with priorities.", price: "KES 25,000–75,000 · credited if you sign a retainer" },
  { name: "Office IT setup", scope: "New or relocated office: network, Wi-Fi, printers, user devices and email.", price: "From KES 80,000" },
  { name: "Network & structured cabling", scope: "LAN/WAN, Wi-Fi, switches, routers, firewalls and documentation.", price: "Quoted per site" },
  { name: "Server & systems", scope: "Server setup, virtualisation, storage and user administration.", price: "Quoted per project" },
  { name: "Cloud migration", scope: "Email, files and identity moved to Microsoft 365 or Google Workspace.", price: "Quoted per mailbox" },
  { name: "Backup & disaster recovery", scope: "Backup design, recovery plan and restore testing.", price: "Quoted per project" },
  { name: "IT consulting", scope: "Technology strategy, budgets, architecture and requirements gathering.", price: "Day rate" },
  { name: "Emergency / out-of-scope work", scope: "Outside retainer scope, or for non-subscribers.", price: "Hourly rate card" },
] as const;

export const faqs = [
  {
    question: "What exactly is a managed IT subscription?",
    answer:
      "It means Hive Tech acts as your IT department for a fixed monthly fee. You get a service desk, proactive monitoring, patching, security basics, cloud administration, scheduled on-site visits and a written SLA. You also get a named account manager and regular reports — not just a technician when something breaks.",
  },
  {
    question: "How quickly will you respond when something breaks?",
    answer:
      "Every subscription is signed with an SLA. The framework targets a 30-minute response for a P1 critical incident (a business-wide outage), 1 hour for P2, 4 business hours for P3 and 1 business day for P4. Hive Essentials has a 1-hour P1 target. Response targets are not resolution guarantees — third-party issues or hardware availability can affect fix time.",
  },
  {
    question: "Are the prices really published? What is included?",
    answer:
      "Yes. Hive Essentials is KES 20,000/month, Business KES 55,000/month and Premium KES 110,000/month, excluding VAT. Each tier includes remote support, patching and endpoint protection, cloud admin, backup monitoring and reporting. Hardware, software licences and internet charges are billed separately. Organisations above 60 users are quoted at roughly KES 1,800–2,200 per user per month.",
  },
  {
    question: "Is there a setup or onboarding fee?",
    answer:
      "Onboarding is normally equal to one month's retainer because we document your systems, fix critical gaps and deploy monitoring before the service goes live. We are waiving that fee for our first 10 clients while we build reference customers. Agreements run for 12 months, with a 5% discount for annual prepayment.",
  },
  {
    question: "How long does onboarding take?",
    answer:
      "Four to six weeks. Week 1 is discovery, week 2 is assessment, week 3 is documentation and the final SLA, week 4 is remediation and agent deployment, and weeks 5–6 activate the service desk with your sign-off. We document your network, assets, licences and procedures as we go.",
  },
  {
    question: "Do you work with schools, clinics and SACCOs?",
    answer:
      "Yes. These are core segments for us. We understand student and exam systems, patient and billing systems, and SACCO core banking uptime — and the data-protection duties that come with those records. We can help align your IT practices with the Data Protection Act, 2019 as part of onboarding.",
  },
  {
    question: "What about the Data Protection Act and our members' or patients' data?",
    answer:
      "Security is built in from day one: least-privilege access, multi-factor authentication, a password vault and tested backups. We document what data you hold and who can reach it, and we work toward data-processing agreements aligned with the Data Protection Act, 2019. Education, health and financial-services processing is not exempt regardless of organisation size.",
  },
  {
    question: "Can you help with government tenders or AGPO?",
    answer:
      "AGPO reserves 30% of public procurement for youth-, women- and disability-owned enterprises, and ICT services are a reserved category. Hive is AGPO-ready and plans to register for ICTA accreditation. We can support public institutions through maintenance contracts, installations and service contracts — contact us with the tender details.",
  },
  {
    question: "Do you sell laptops, firewalls and software licences?",
    answer:
      "Yes. We source hardware and licensed software through authorised Kenyan distributors, add a 10–15% margin, and handle installation, warranty tracking and safe disposal. That way you get the right specification rather than simply the cheapest box. Hardware and licences are billed separately from the retainer.",
  },
  {
    question: "What happens in the free IT health check?",
    answer:
      "It is a 30-minute call or on-site conversation using a short checklist. We look at your devices, network, backups, security basics and cloud setup, then tell you plainly where the risks are and what to do first. There is no obligation. Many organisations then choose a paid assessment (KES 25,000–75,000), which is credited against their first three months if they sign a retainer.",
  },
];
