import Link from "next/link";
import Image from "next/image";
import { CTAButton } from "@/components/CTAButton";
import { LocalBusinessJsonLd } from "@/components/JsonLd";
import { ProfessionalServiceJsonLd } from "@/components/JsonLd";

const servicesSnapshot = [
  {
    title: "Monthly Bookkeeping",
    description: "Ongoing bookkeeping so you stay on top of numbers and tax-ready year-round.",
    href: "/services#monthly",
  },
  {
    title: "Cleanup & Catch-up",
    description: "Get behind? We'll bring your books up to date and set you up for smooth ongoing support.",
    href: "/services/cleanup",
  },
  {
    title: "Consulting & Training",
    description: "One-off advice or training so you can handle more in-house with confidence.",
    href: "/services#consulting",
  },
];

const howItWorks = [
  {
    step: 1,
    title: "Discovery call",
    description: "We discuss your business, systems, and goals so we can tailor our approach.",
  },
  {
    step: 2,
    title: "Setup",
    description: "We align on software, chart of accounts, and processes so nothing slips through.",
  },
  {
    step: 3,
    title: "Ongoing support",
    description: "Regular bookkeeping and reporting so you have clarity and stay tax-ready.",
  },
];

const testimonials = [
  {
    quote:
      "Finally have peace of mind about my books. Professional, responsive, and the guarantee made it a no-brainer.",
    name: "Testimonial Name",
    role: "Small business owner",
  },
  {
    quote:
      "Clean books and clear reports. Worth every penny and then some.",
    name: "Testimonial Name",
    role: "Freelancer",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <LocalBusinessJsonLd />
      <ProfessionalServiceJsonLd />

      {/* Hero */}
      <section
        className="page-section relative py-16 sm:py-24 overflow-hidden"
        aria-labelledby="hero-heading"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary-50/60 via-transparent to-transparent" aria-hidden />
        <div className="flex flex-col-reverse sm:flex-row items-center gap-10">
          {/* Text */}
          <div className="flex-1">
            <h1
              id="hero-heading"
              className="page-title"
            >
              Bookkeeping that frees you to run your business
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-stone-600">
              Clean books, clear reports, and tax-ready records—so you can focus on
              growth. 100% satisfaction in month one or you don&apos;t pay.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <CTAButton>Book a Free Consultation</CTAButton>
              <span className="text-sm text-stone-500">No obligation</span>
            </div>
          </div>
          {/* Headshot */}
          <div className="shrink-0 flex flex-col items-center gap-3">
            <div className="relative h-56 w-56 sm:h-72 sm:w-72 rounded-2xl overflow-hidden shadow-lg ring-4 ring-primary-100">
              <Image
                src="/images/tyrus-burton.png"
                alt="Tyrus Burton, Magnolia Advisory Group"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-stone-800">Mississippi State Accounting Senior</p>
              <p className="text-sm font-medium text-primary-700">Hail State</p>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof bar */}
      <section
        className="border-y border-stone-300/80 bg-white/80 py-6"
        aria-label="Social proof"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-stone-700 tracking-wide uppercase">
            Trusted by small business owners and entrepreneurs
          </p>
        </div>
      </section>

      {/* Services snapshot */}
      <section
        className="page-section"
        aria-labelledby="services-heading"
      >
        <h2
          id="services-heading"
          className="section-title"
        >
          How we help
        </h2>
        <p className="mt-2 text-stone-600">
          Whether you need ongoing bookkeeping, a catch-up, or expert guidance.
        </p>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {servicesSnapshot.map((service) => (
            <article
              key={service.title}
              className="card p-6 border border-stone-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="font-serif text-lg font-semibold text-stone-900">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-stone-600">
                {service.description}
              </p>
              <div className="mt-4">
                <Link
                  href={service.href}
                  className="text-sm font-semibold text-primary-700 hover:text-primary-800 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 rounded"
                >
                  Learn more →
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <CTAButton>Book a Free Consultation</CTAButton>
        </div>
      </section>

      {/* How it works */}
      <section
        className="border-t border-stone-200/80 bg-stone-50 page-section"
        aria-labelledby="how-heading"
      >
        <div className="max-w-6xl">
          <h2
            id="how-heading"
            className="section-title"
          >
            How it works
          </h2>
          <p className="mt-2 text-stone-600">
            Simple, transparent, and designed around your business.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {howItWorks.map((item) => (
              <div key={item.step} className="flex gap-4">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-700 text-sm font-bold text-white shadow-md"
                  aria-hidden
                >
                  {item.step}
                </span>
                <div>
                  <h3 className="font-serif font-semibold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-stone-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <CTAButton>Book a Free Consultation</CTAButton>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="page-section"
        aria-labelledby="testimonials-heading"
      >
        <h2
          id="testimonials-heading"
          className="section-title"
        >
          What clients say
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <blockquote
              key={i}
              className="card-accent p-6 border-l-4 border-primary-600 bg-primary-50/40"
            >
              <p className="text-stone-700">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-4">
                <cite className="not-italic">
                  <span className="font-semibold text-stone-900">{t.name}</span>
                  <span className="text-stone-500"> — {t.role}</span>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
        <div className="mt-10 text-center">
          <CTAButton>Book a Free Consultation</CTAButton>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="border-t border-stone-200/80 bg-primary-700 page-section"
        aria-labelledby="final-cta-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="final-cta-heading"
            className="section-title !text-white"
          >
            Ready for clean books?
          </h2>
          <p className="mt-4 text-primary-100">
            100% satisfaction in month one or you don&apos;t pay. Book a free
            consultation and we&apos;ll find the right fit.
          </p>
          <div className="mt-8">
            <Link
              href="https://calendly.com/tyrus-burton7/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary-700 shadow-md hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-700 transition-colors"
              aria-label="Book a free consultation"
            >
              Book a Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
