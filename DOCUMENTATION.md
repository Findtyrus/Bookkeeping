# Documentation – Bookkeeping Website

Decisions and reasoning from the build session.

## Tech stack

- **Next.js 14 (App Router)** – SSR/SSG, Metadata API, server actions/API routes.
- **Tailwind CSS** – Utility-first styling; design tokens in `globals.css` and `tailwind.config.ts`.
- **Resend** – Contact form email delivery; client is lazy-initialized so build succeeds without `RESEND_API_KEY`.
- **Sanity.io** – Blog CMS; client is lazy-initialized so build succeeds without `NEXT_PUBLIC_SANITY_PROJECT_ID`. GROQ queries in `lib/sanity.ts`; schema documented in `docs/SANITY_SCHEMA.md`.
- **Calendly** – Embedded on `/book` via iframe; URL from `NEXT_PUBLIC_CALENDLY_URL`.

## Site structure

- **Home** – Hero, social proof bar, services snapshot (3 cards), how it works (3 steps), testimonials, final CTA. Primary CTA "Book a Free Consultation" after every major section and in nav/footer.
- **Services** – Three types (Monthly, Cleanup/Catch-up, Consulting & Training); no pricing; each has features, "Best for", and CTA. Cleanup links to `/services/cleanup`.
- **Services cleanup** – Dedicated landing page for cleanup/catch-up with urgency copy and single primary CTA.
- **Pricing** – Guarantee headline and subheading; three tier cards (Essential, Professional "Most Popular", Premium); trust block.
- **Contact** – Form posts to `/api/contact`; on success redirects to `/thank-you` for GA/Ads conversion tracking.
- **Thank-you** – Dedicated page; no inline-only success message.
- **Book** – Calendly embed.

## SEO

- Per-page `<title>` and meta description (155–160 chars) via Next.js `metadata` / `generateMetadata`.
- `app/sitemap.ts` – Static routes plus Sanity blog slugs (when project ID is set).
- `app/robots.ts` – Allow all; sitemap URL from `NEXT_PUBLIC_SITE_URL`.
- JSON-LD: `LocalBusiness` and `ProfessionalService` on homepage; `BlogPosting` on each blog post.
- Images: `next/image` used on blog posts; Sanity CDN allowed in `next.config.mjs` via `images.remotePatterns`.

## UX and accessibility

- **Primary CTA** – "Book a Free Consultation" in sticky nav, hero, after every major section, footer; aim for never more than one scroll from a CTA.
- **Forms** – Loading state ("Sending…"), explicit error message (role="alert"), success via redirect to `/thank-you`.
- **Trust** – Testimonials and guarantee on homepage; guarantee/trust block on pricing and contact.
- **Mobile** – Mobile-first layout; header shows CTA and a simplified nav list on small screens.
- **A11y** – Skip link to `#main-content`; focus rings on interactive elements (focus:ring-2); semantic HTML (header, main, footer, sections, headings); form labels and aria-required/aria-invalid where needed. Colour contrast uses primary-600 on white (WCAG AA).

## Content placeholders

- Business name is Magnolia Advisory Group; update footer tagline if desired.
- Testimonials in `app/page.tsx` – replace with real quotes, names, roles.
- About page – placeholder paragraph; replace with your background and credentials.
- Logo – Header/Footer use text; replace with SVG or image when available.

## Environment variables

- **Build-time safe** – Resend and Sanity clients are created only when env vars are set (lazy init), so `npm run build` works without any `.env.local`.
- **Runtime** – Contact form and blog need the appropriate keys in production.

## File structure

- `app/` – Routes and layouts; `api/contact/route.ts` for Resend.
- `components/` – Header, Footer, CTAButton, ContactForm, PortableText, JsonLd.
- `lib/` – `resend.ts` (sendContactEmail), `sanity.ts` (client, urlFor, getPosts, getPostBySlug, getAllPostSlugs).
