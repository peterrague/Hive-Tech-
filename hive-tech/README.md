# Hive Tech Consultancy — website

Production-ready marketing site for **Hive Tech Consultancy Ltd**, Nairobi, Kenya: published managed-IT prices, written SLAs and a clear path to a free IT health check.

Built with **Next.js 15 (App Router), TypeScript, Tailwind CSS 4, shadcn-style UI primitives, Lucide icons and Framer Motion**.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then edit the values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build     # production build
npm run start     # serve the production build
npm run lint      # ESLint
```

## Environment variables

| Variable | Purpose | Example |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, sitemap, Open Graph | `https://hivetech.co.ke` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp click-to-chat number, digits only | `254712345678` |
| `RESEND_API_KEY` | Enables real email delivery through Resend | `re_...` |
| `EMAIL_FROM` | Verified Resend sender | `Hive Tech <hello@yourdomain.com>` |
| `CONTACT_EMAIL` | Inbox that receives enquiries | `hello@yourdomain.com` |

Create `.env.local` locally and the same variables in Vercel → Project → Settings → Environment Variables.

**Form behaviour:** with `RESEND_API_KEY` configured, enquiries are delivered via the Resend REST API (no extra SDK needed). Without a key, the form still works: it shows a success state with a pre-filled `mailto:` link and a WhatsApp option, and logs the submission server-side. Swap providers later by editing only `src/lib/email.ts`.

> Before go-live: replace the placeholder phone/email and verify your Resend sending domain.

## Deploy to Vercel

1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Next.js** (detected automatically). Build command `npm run build`.
4. Add the environment variables above (at minimum `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_WHATSAPP_NUMBER`).
5. Click **Deploy**. Preview deployments get their own URLs; production uses your domain.
6. Add your custom domain in **Settings → Domains**, then set `NEXT_PUBLIC_SITE_URL` to that exact URL and redeploy.

No database or external service is required for the site to run.

## Project structure

```text
src/
  app/
    actions.ts             # contact + newsletter server actions
    layout.tsx             # metadata, fonts, header/footer, WhatsApp button
    page.tsx               # home
    services/ pricing/ about/ contact/ faq/ privacy/ resources/
    sitemap.ts robots.ts opengraph-image.tsx icon.svg
  components/
    brand/                 # logo + honeycomb/circuit motif
    forms/                 # contact form
    layout/                # header, footer, WhatsApp button, newsletter
    motion/                # reduced-motion-aware reveal wrapper
    sections/              # pricing cards, comparison/SLA tables, CTAs
    ui/                    # shadcn-style Button, Card, Input, Accordion, etc.
  lib/
    site.ts                # company details, tiers, pricing, SLA, FAQs
    email.ts               # Resend integration + mailto fallback
    form-state.ts utils.ts
public/brand/              # logo assets extracted from the supplied logo
```

## Where to change content

- **Prices, tiers, SLA targets, FAQs, one-off services, contact details, WhatsApp link:** `src/lib/site.ts`.
- **Company details in metadata/footer:** `src/lib/site.ts` and `src/app/layout.tsx`.
- **Founder bios, coverage and mission copy:** `src/app/about/page.tsx`.
- **Legal text:** `src/app/privacy/page.tsx` (placeholder — have it reviewed before launch).
- **Logo:** `public/brand/hive-tech-logo.png` (navy) and `hive-tech-logo-light.png` (for dark backgrounds), generated from the supplied primary logo. Brand colours: navy `#0E1F3D`, gold `#F5A524`, cloud `#F6F7F9`, secondary `#5B6B82`.

## Before launch checklist

- [ ] Keep phone/WhatsApp as +254 717 875 884 (already set in `src/lib/site.ts` and `.env.example`); replace the placeholder email and office address.
- [ ] Add founder bios and confirm AGPO/ICTA registration status.
- [ ] Configure Resend (API key, verified `EMAIL_FROM`, receiving inbox).
- [ ] Replace the privacy placeholder with a reviewed policy.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the production domain.
- [ ] Verify WhatsApp clicks on mobile and submit both forms.

## Notes

- Next.js is pinned to 15.x as requested; `package.json` overrides `postcss` to a patched version to avoid known advisories without moving to Next 16.
- Images use `next/image`; fonts are self-hosted by Next via `next/font/google` at build time.
- Animations are subtle and automatically disabled when the visitor prefers reduced motion.
- All meaningful controls are keyboard accessible, semantic HTML is used throughout, and a skip link is provided.
