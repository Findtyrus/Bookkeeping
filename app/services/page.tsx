import type { Metadata } from "next";
import Link from "next/link";
import { CTAButton } from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Monthly bookkeeping, cleanup and catch-up, and consulting and training for small businesses and entrepreneurs. Find the right fit.",
};

const services = [
  {
    id: "monthly",
    title: "Monthly Bookkeeping",
    bestFor: "Businesses that want ongoing, accurate books and tax-ready records.",
    features: [
      "Regular transaction coding and categorization",
      "Bank and credit card reconciliation",
      "Monthly or quarterly financial reports",
      "Clean records for your accountant at tax time",
      "Dedicated point of contact",
    ],
  },
  {
    id: "cleanup",
    title: "Cleanup & Catch-up",
    bestFor: "Businesses that are behind on their books and need to get current.",
    features: [
      "Catch-up on past months or years",
      "Reconciliation of all accounts",
      "Cleanup of uncategorized or messy transactions",
      "Organized records for ongoing bookkeeping or handoff to an accountant",
      "Flexible timelines to suit deadlines (e.g. tax filing)",
    ],
  },
  {
    id: "consulting",
    title: "Consulting & Training",
    bestFor: "Business owners who want to do more in-house or need one-off expert advice.",
    features: [
      "Software setup and workflow design",
      "Chart of accounts and process review",
      "Training on bookkeeping basics or your tools",
      "Ad-hoc advisory for specific decisions or projects",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <section className="page-section">
        <h1 className="page-title">
          Services
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-stone-600">
          We offer monthly bookkeeping, cleanup and catch-up, and consulting and
          training. No pricing on this page—see{" "}
          <Link href="/pricing" className="font-medium text-primary-600 hover:text-primary-700">
            Pricing
          </Link>{" "}
          for tiers.
        </p>
      </section>

      <div className="border-t border-stone-200/80">
        {services.map((service) => (
          <section
            key={service.id}
            id={service.id}
            className="page-section scroll-mt-24"
            aria-labelledby={`${service.id}-heading`}
          >
            <h2
              id={`${service.id}-heading`}
              className="section-title"
            >
              {service.title}
            </h2>
            <p className="mt-2 text-sm font-medium text-stone-600">
              Best for: {service.bestFor}
            </p>
            <ul className="mt-6 list-disc space-y-2 pl-5 text-stone-700">
              {service.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              {service.id === "cleanup" && (
                <Link
                  href="/services/cleanup"
                  className="text-sm font-medium text-primary-600 hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 rounded"
                >
                  Learn more about cleanup →
                </Link>
              )}
              <CTAButton href="/book">Book a Free Consultation</CTAButton>
            </div>
          </section>
        ))}
      </div>

      <section className="page-section border-t border-stone-200/80 bg-white/60">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-stone-700">
            Not sure which service fits? Book a free consultation and we&apos;ll
            help you choose.
          </p>
          <div className="mt-6">
            <CTAButton>Book a Free Consultation</CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
