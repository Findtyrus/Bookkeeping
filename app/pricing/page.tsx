import type { Metadata } from "next";
import { CTAButton } from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "100% satisfaction in month one or you don't pay. Transparent pricing: Essential, Professional, and Premium bookkeeping for small businesses.",
};

const tiers = [
  {
    name: "Essential",
    price: "$300–$350/month",
    description: "Freelancers and solo owners under $100k revenue.",
    features: [
      "Monthly bookkeeping",
      "Bank & credit card reconciliation",
      "Monthly financial summary",
      "Tax-ready records",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "$350–$450/month",
    description: "Growing businesses with multiple accounts. Our most popular tier.",
    features: [
      "Everything in Essential",
      "Multiple accounts supported",
      "Dedicated bookkeeper",
      "Quarterly reviews",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "Starting from $450/month",
    description: "Established or multi-entity businesses with more complex needs.",
    features: [
      "Everything in Professional",
      "Multi-entity support",
      "Custom reporting",
      "Priority support",
    ],
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <section className="page-section">
        <h1 className="page-title">
          100% satisfaction in month one or you don&apos;t pay.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-stone-600">
          Most small businesses lose thousands each year due to messy books and
          avoidable tax issues. Clean, reliable bookkeeping costs less than one
          bad decision.
        </p>
      </section>

      <section
        className="page-section pt-0 pb-16 sm:pb-20"
        aria-label="Pricing tiers"
      >
        <div className="grid gap-8 lg:grid-cols-3">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                tier.popular
                  ? "border-primary-600 bg-primary-50/50 shadow-lg ring-2 ring-primary-600"
                  : "border-stone-200/80 bg-white"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-primary-600 px-3 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                </div>
              )}
              <h2 className="section-title text-xl sm:text-2xl">{tier.name}</h2>
              <p className="mt-2 text-2xl font-semibold text-stone-900">
                {tier.price}
              </p>
              <p className="mt-2 text-sm text-stone-600">{tier.description}</p>
              <ul className="mt-6 flex-1 list-disc space-y-2 pl-5 text-sm text-stone-700">
                {tier.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="mt-8">
                <CTAButton>Book a Free Consultation</CTAButton>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Trust: guarantee + CTA */}
      <section
        className="page-section border-t border-stone-200/80 bg-white/60"
        aria-label="Guarantee"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-lg font-medium text-stone-900">
            100% satisfaction in month one or you don&apos;t pay. No fine print—we
            stand behind our work.
          </p>
          <div className="mt-6">
            <CTAButton>Book a Free Consultation</CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
