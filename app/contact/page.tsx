import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { CTAButton } from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch for a free bookkeeping consultation. We'll help you find the right service and answer your questions.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <section className="page-section">
        <h1 className="page-title">
          Contact us
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-stone-600">
          Send a message and we&apos;ll get back to you shortly. Or{" "}
          <Link href="/book" className="font-medium text-primary-600 hover:text-primary-700">
            book a free consultation
          </Link>{" "}
          to talk through your needs.
        </p>
      </section>

      <section
        className="page-section pt-0 pb-12 sm:pb-16"
        aria-labelledby="form-heading"
      >
        <h2 id="form-heading" className="sr-only">
          Send a message
        </h2>
        <ContactForm />
      </section>

      {/* Trust block */}
      <section
        className="page-section border-t border-stone-200/80 bg-white/60"
        aria-label="Trust and guarantee"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-lg font-medium text-stone-900">
            100% satisfaction in month one or you don&apos;t pay. We stand behind
            our work.
          </p>
          <div className="mt-6">
            <CTAButton>Book a Free Consultation</CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
