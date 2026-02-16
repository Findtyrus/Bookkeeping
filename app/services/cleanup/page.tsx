import type { Metadata } from "next";
import { CTAButton } from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Cleanup & Catch-up Bookkeeping",
  description:
    "Behind on your books? Get caught up with professional cleanup and catch-up bookkeeping. Tax deadlines and messy records don't wait—book a free consultation.",
};

export default function CleanupPage() {
  return (
    <div className="min-h-screen">
      {/* Hero – urgency-focused */}
      <section
        className="page-section max-w-4xl py-16 sm:py-24"
        aria-labelledby="cleanup-hero-heading"
      >
        <h1
          id="cleanup-hero-heading"
          className="page-title"
        >
          Behind on your books? Get caught up—before it costs you more.
        </h1>
        <p className="mt-4 text-lg text-stone-600">
          Tax deadlines and audits don&apos;t wait. Messy or missing records lead
          to missed deductions, penalties, and stress. We bring your books up to
          date and set you up for smooth ongoing bookkeeping.
        </p>
        <div className="mt-8">
          <CTAButton>Book a Free Consultation</CTAButton>
        </div>
      </section>

      {/* Urgency copy */}
      <section
        className="page-section border-t border-stone-200/80 bg-white/60 max-w-4xl"
        aria-labelledby="why-now-heading"
      >
        <div>
          <h2
            id="why-now-heading"
            className="section-title"
          >
            Why act now
          </h2>
          <ul className="mt-6 space-y-4 text-stone-700">
            <li>
              <strong>Tax filing:</strong> The longer you wait, the harder it is
              to reconstruct the year—and the closer the deadline gets.
            </li>
            <li>
              <strong>Cost of delay:</strong> Errors and missed deductions from
              messy books often cost more than the cost of a proper cleanup.
            </li>
            <li>
              <strong>Peace of mind:</strong> Once you&apos;re current, you can
              switch to monthly bookkeeping and never get behind again.
            </li>
          </ul>
          <div className="mt-10">
            <CTAButton>Book a Free Consultation</CTAButton>
          </div>
        </div>
      </section>

      {/* Single primary CTA block */}
      <section
        className="page-section border-t border-stone-200/80"
        aria-labelledby="cleanup-cta-heading"
      >
        <div className="max-w-2xl mx-auto text-center">
          <h2
            id="cleanup-cta-heading"
            className="section-title"
          >
            Get your books in order. Start with a free consultation.
          </h2>
          <div className="mt-6">
            <CTAButton>Book a Free Consultation</CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
