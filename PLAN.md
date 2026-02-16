# Bookkeeping Business Website – Implementation Plan (Updated)

## 1. Site structure and pages

Build these routes:

| Route | Purpose |
|-------|--------|
| `/` | Home – hero, social proof, services snapshot, how it works, testimonials, CTA |
| `/services` | Three service types (no pricing): Monthly Bookkeeping, Cleanup/Catch-up, Consulting & Training |
| `/services/cleanup` | **Dedicated landing page** for Cleanup/Catch-up: own hero, urgency-focused copy, direct CTA to book (high-intent conversion path) |
| `/pricing` | Three tiers (Essential, Professional, Premium) with guarantee headline and tier cards |
| `/how-it-works` | 3-step process |
| `/about` | Your story, credentials, trust |
| `/blog` | Blog list (content from Sanity) |
| `/blog/[slug]` | Single post (Sanity) |
| `/contact` | Contact form → on success redirect to `/thank-you` |
| `/book` | Calendly embed for consultation scheduling |
| `/thank-you` | Dedicated post-submit page (for GA/Google Ads conversion tracking) |

---

## 2. Services page (`/services`)

- **No pricing** on this page; pricing lives only on `/pricing`.
- Three service sections:
  1. **Monthly Bookkeeping** – feature list, “Best for” line, CTA
  2. **Cleanup/Catch-up** – feature list, “Best for” line, CTA (can link to `/services/cleanup` for more)
  3. **Consulting & Training** – feature list, “Best for” line, CTA
- Each section: heading, features (bullets), “Best for: …”, button CTA (e.g. “Book a Free Consultation”).

---

## 3. Pricing page (`/pricing`)

- **Lead copy**
  - Headline: **“100% satisfaction in month one or you don’t pay.”**
  - Subheading: **“Most small businesses lose thousands each year due to messy books and avoidable tax issues. Clean, reliable bookkeeping costs less than one bad decision.”**
- **Three tier cards:**
  - **Essential:** $300–$350/month (e.g. freelancers, solo owners under $100k)
  - **Professional:** $350–$450/month – **“Most Popular”** with clear visual highlight (badge/border)
  - **Premium:** “Starting from $450/month” (no range) – established or multi-entity businesses
- Each card ends with a CTA to book a consultation.
- Reuse trust signals (testimonials, guarantee, credentials) on this page.

---

## 4. Services cleanup landing page (`/services/cleanup`)

- **Dedicated landing page** for Cleanup/Catch-up bookkeeping.
- Own **hero** with urgency-focused headline and subhead (e.g. behind on books, tax deadlines, catch-up pain).
- **Urgency-focused copy** in the body (why act now, what happens if they don’t).
- **Single primary CTA:** Book a consultation (same “Book a Free Consultation” as rest of site).
- Minimal navigation distraction; conversion-focused layout.
- SEO: unique `<title>` and meta description targeting “cleanup bookkeeping”, “catch-up bookkeeping”, etc.

---

## 5. Tech stack

- **Framework:** Next.js 14, App Router, TypeScript.
- **Styling:** Tailwind CSS.
- **Hosting:** Vercel.
- **Blog CMS:** **Sanity.io** from day one (not MDX files). Non-developers write and publish posts in Sanity; Next.js fetches and renders. Set up schema (title, slug, excerpt, body, date, cover image) and front-end list/detail pages.
- **Contact form:** Resend for email delivery. Implement API route (e.g. `app/api/contact/route.ts`) and **test end-to-end** (submit form → email received) before moving on.
- **Booking:** Calendly embedded on `/book` (iframe or Calendly’s embed script).

---

## 6. Contact and conversion

- **After contact form submit:** Redirect to **`/thank-you`** (dedicated page). Do not rely only on an inline success message. This allows conversion tracking in Google Analytics and Google Ads.
- **Primary CTA site-wide:** **“Book a Free Consultation”**
  - Must appear in: **sticky nav**, **hero**, **after every major section**, **footer**.
  - **Never more than one scroll away** from this CTA on any page.

---

## 7. SEO

- **Metadata:** Every page has a unique `<title>` and meta description (155–160 characters) via the Next.js Metadata API (`metadata` / `generateMetadata`).
- **Sitemap and robots:** Implement `app/sitemap.ts` and `app/robots.ts` from day one. Include all static routes and Sanity-driven blog slugs.
- **JSON-LD:**
  - Homepage: **LocalBusiness** and **ProfessionalService** schema.
  - Every blog post: **BlogPosting** schema.
- **URLs:** Clean, readable; no query params for core content.
- **Images:** All images optimised with `next/image`. Target strong **Core Web Vitals** (LCP, CLS, INP).

---

## 8. UX and trust

- **Homepage must include:**
  - Benefit-focused hero headline and subhead
  - Social proof bar
  - Services snapshot (3 cards linking to `/services`)
  - “How it works” 3-step section
  - Testimonials
  - Final CTA block
- **Trust signals** (testimonials, satisfaction guarantee, credentials) must appear on:
  - Homepage
  - Pricing page
  - Contact page  
  (not only on the homepage.)
- **Forms:** Clear loading states; explicit success and error messages.
- **Design:** Mobile-first, responsive. **WCAG AA** colour contrast, focus states, and proper `aria` labels throughout.

---

## 9. Content you have (for build)

- **Pricing tiers:** Essential $300–$350/mo (freelancers, solo under $100k); Professional $350–$450/mo (most popular, growing businesses, multiple accounts); Premium from $450/mo (established / multi-entity).
- **Service types:** Monthly Bookkeeping, Cleanup/Catch-up, Consulting & Training – full feature lists available for each.
- **Key differentiator:** First month satisfaction guarantee or the client pays nothing.

---

## 10. What’s still needed from you before build

- Business name and logo (SVG preferred)
- Brand colours
- 2–3 testimonial quotes with names and roles
- About page copy (your background and credentials)
- 2–3 initial blog post titles (to scaffold blog structure in Sanity)

---

## 11. Implementation order (recommended)

1. **Scaffold:** Next.js 14 App Router, Tailwind, TypeScript, base layout, sticky header (with “Book a Free Consultation”), footer (with CTA).
2. **Home:** Hero, social proof bar, services snapshot (3 cards), how it works (3 steps), testimonials, final CTA. Ensure no more than one scroll between CTAs.
3. **Services:** Three sections (Monthly, Cleanup/Catch-up, Consulting & Training) with features, “Best for”, CTA. Link Cleanup to `/services/cleanup`.
4. **`/services/cleanup`:** Dedicated landing page with hero, urgency copy, single primary CTA.
5. **Pricing:** Guarantee headline and subheading, three tier cards (Essential, Professional “Most Popular”, Premium), CTAs. Add trust block.
6. **How it works & About:** Static content pages.
7. **Contact:** Form with Resend API route; redirect to `/thank-you` on success. Loading and error states. Trust signals on page.
8. **Thank-you page:** Simple confirmation message; ready for GA/Ads conversion tag.
9. **Book:** Calendly embed.
10. **Sanity:** Schema and studio for blog; fetch on `/blog` and `/blog/[slug]`; metadata and JSON-LD BlogPosting.
11. **SEO:** `sitemap.ts`, `robots.ts`, JSON-LD on home and blog, per-page metadata, `next/image` everywhere.
12. **UX/a11y pass:** WCAG AA contrast, focus states, aria labels, mobile check.

---

## 12. File structure (conceptual)

```
app/
  layout.tsx
  page.tsx                    # Home
  services/
    page.tsx                  # Services (3 types)
    cleanup/page.tsx          # Cleanup landing
  pricing/page.tsx
  how-it-works/page.tsx
  about/page.tsx
  blog/
    page.tsx                  # List from Sanity
    [slug]/page.tsx           # Post from Sanity
  contact/page.tsx
  book/page.tsx               # Calendly embed
  thank-you/page.tsx
  api/
    contact/route.ts          # Resend
  sitemap.ts
  robots.ts
components/
  Header.tsx                  # Sticky nav + primary CTA
  Footer.tsx                  # CTA + links
  ContactForm.tsx
  ServiceCard.tsx
  TestimonialCard.tsx
  TrustBlock.tsx
  # ...
lib/
  sanity.ts                   # Sanity client, queries
  resend.ts                   # Resend send helper
```

Sanity project lives in repo or separate; Next.js reads via `lib/sanity.ts` and GROQ.
