# Bookkeeping Business Website

Next.js 14 (App Router) website for a bookkeeping business targeting small business owners and entrepreneurs. Includes services, pricing, blog (Sanity), contact form (Resend), and Calendly booking.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Environment variables**  
   Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SITE_URL` – production URL (for sitemap, JSON-LD)
   - `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_FORM_TO_EMAIL` – contact form
   - `NEXT_PUBLIC_CALENDLY_URL` – Calendly page URL for `/book`
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` – blog (optional; blog works empty without)

3. **Sanity blog**  
   Create a project at [sanity.io](https://sanity.io) and add the `post` schema (see [docs/SANITY_SCHEMA.md](docs/SANITY_SCHEMA.md)).

4. **Run**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Contact form (Resend)

- POST `/api/contact` expects `name`, `email`, `message` (required); `phone` optional.
- On success the form redirects to `/thank-you` for conversion tracking.
- Test end-to-end: submit the form and confirm the email is received (requires valid `RESEND_*` and `CONTACT_FORM_TO_EMAIL` in `.env.local`).

## Calendly

Set `NEXT_PUBLIC_CALENDLY_URL` to your Calendly scheduling page (e.g. `https://calendly.com/your-username/consultation`). The `/book` page embeds it in an iframe.

## Deploy (Vercel)

Connect the repo to Vercel and add the same env vars. Build command: `npm run build`; output: default Next.js.

## Replace placeholders

- **Business name:** Set to Magnolia Advisory Group; update logo/brand as needed.
- **Logo:** Replace the text in `components/Header.tsx` and `components/Footer.tsx` with your logo SVG or image.
- **Brand colours:** Update CSS variables in `app/globals.css` and `tailwind.config.ts` (primary-50 through primary-700).
- **Testimonials / About:** Update `app/page.tsx` (testimonials array) and `app/about/page.tsx` (copy).
