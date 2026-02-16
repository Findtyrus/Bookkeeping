import type { Metadata } from "next";
import { CTAButton } from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Simple 3-step process: discovery call, setup, and ongoing bookkeeping. We align on your business and tools so nothing slips through.",
};

const steps = [
  {
    number: 1,
    title: "Discovery call",
    description:
      "We discuss your business, current systems, and goals. This helps us tailor our approach and recommend the right service and software.",
  },
  {
    number: 2,
    title: "Setup",
    description:
      "We align on software, chart of accounts, and processes. Everything is set up so we can maintain clean, consistent records from day one.",
  },
  {
    number: 3,
    title: "Ongoing support",
    description:
      "Regular bookkeeping and reporting so you have clarity on your numbers and stay tax-ready. You get a dedicated point of contact.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen">
      <section className="page-section">
        <h1 className="page-title">
          How it works
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-stone-600">
          Simple, transparent, and designed around your business.
        </p>
      </section>

      <section
        className="page-section"
        aria-label="Process steps"
      >
        <div className="space-y-12">
          {steps.map((step) => (
            <div
              key={step.number}
              className="card flex gap-6 p-6 sm:p-8"
            >
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-600 text-lg font-bold text-white shadow-soft"
                aria-hidden
              >
                {step.number}
              </span>
              <div>
                <h2 className="section-title text-xl sm:text-2xl">
                  {step.title}
                </h2>
                <p className="mt-2 text-stone-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <CTAButton>Book a Free Consultation</CTAButton>
        </div>
      </section>
    </div>
  );
}
