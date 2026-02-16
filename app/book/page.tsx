import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Free Consultation",
  description:
    "Schedule a free consultation to discuss your bookkeeping needs. We'll find the right service and answer your questions.",
};

// Replace with your Calendly URL, or use env var: process.env.NEXT_PUBLIC_CALENDLY_URL
const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL ?? "https://calendly.com/your-link";

export default function BookPage() {
  return (
    <div className="min-h-screen">
      <section className="page-section py-8">
        <h1 className="page-title">
          Book a free consultation
        </h1>
        <p className="mt-2 text-stone-600">
          Pick a time that works for you. We&apos;ll discuss your business and
          how we can help.
        </p>
      </section>
      <section
        className="page-section pt-0 pb-16"
        aria-label="Scheduling calendar"
      >
        <iframe
          src={CALENDLY_URL}
          title="Schedule a consultation with Magnolia Advisory Group"
          className="h-[800px] w-full min-h-[700px] rounded-lg border-0"
          loading="lazy"
        />
      </section>
    </div>
  );
}
