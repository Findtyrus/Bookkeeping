import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank you",
  description: "Thanks for getting in touch. We'll respond shortly.",
};

export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="mx-auto max-w-md text-center">
        <h1 className="page-title">
          Thank you
        </h1>
        <p className="mt-4 text-stone-600">
          We&apos;ve received your message and will get back to you shortly.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/book"
            className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2"
          >
            Book a Free Consultation
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-900 hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
