import type { Metadata } from "next";
import Image from "next/image";
import { CTAButton } from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Tyrus Burton, founder of Magnolia Advisory Group. Built for small business owners who are tired of guessing what their finances are telling them.",
};

const credentials = [
  "Mississippi State University",
  "Adkerson School of Accountancy",
  "NABA Member",
  "MS Society of CPAs",
  "National Football Foundation Scholar Athlete",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero: image side by side with "The Person Behind Your Numbers" */}
      <section className="page-section">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-14">
          <div className="flex-shrink-0 lg:w-[340px] order-2 lg:order-1">
            <div className="relative aspect-[3/4] w-full max-w-sm mx-auto lg:max-w-none overflow-hidden rounded-2xl bg-stone-100">
              <Image
                src="/images/tyrus-burton.png"
                alt="Tyrus Burton, Founder of Magnolia Advisory Group"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 340px"
                priority
              />
            </div>
          </div>
          <div className="min-w-0 flex-1 order-1 lg:order-2">
            <h1 className="page-title">
              The Person Behind Your Numbers
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-stone-600">
              Magnolia Advisory Group was built for small business owners who are
              tired of guessing what their finances are telling them.
            </p>
          </div>
        </div>
      </section>

      {/* Meet the Founder: credentials bar + bio */}
      <section
        className="page-section border-t border-stone-200/80"
        aria-labelledby="founder-heading"
      >
        <h2 id="founder-heading" className="sr-only">
          Meet the Founder
        </h2>
        <div className="max-w-3xl">
          <p className="text-sm text-stone-600 font-medium tracking-wide mb-8">
            {credentials.join(" · ")}
          </p>
          <p className="text-xl font-semibold text-stone-900">
            Tyrus Burton
          </p>
          <p className="text-stone-600">Founder, Magnolia Advisory Group</p>
          <div className="mt-6 space-y-5 text-stone-700 leading-relaxed">
            <p>
              Hi, I&apos;m Tyrus Burton — founder of Magnolia Advisory Group
              and an accounting student at Mississippi State University&apos;s
              Adkerson School of Accountancy, one of the most respected
              accounting programs in the Southeast.
            </p>
            <p>
              Before starting Magnolia, I spent time in the trenches of real
              financial work. I&apos;ve executed substantive audit testing for
              banking-sector clients at a regional CPA firm, analyzed defense
              contract pricing at Huntington Ingalls Industries, and supported
              multi-million dollar shipbuilding programs at Bollinger
              Shipyards. That&apos;s not textbook experience — that&apos;s
              knowing how money actually moves inside a business.
            </p>
            <p>
              I started Magnolia Advisory Group because I saw a gap. Small
              business owners and entrepreneurs were making critical financial
              decisions with messy, unreliable books — not because they
              didn&apos;t care, but because nobody had set them up properly. I
              wanted to fix that.
            </p>
            <p>
              My approach is simple: clean books, clear numbers, no jargon. You
              get accurate monthly financials, a bookkeeper who actually
              understands accounting at a deep level, and the confidence to make
              decisions and show up to tax season ready.
            </p>
            <p>
              I&apos;m a member of the National Association of Black
              Accountants, the Mississippi Society of CPAs, and the Accounting
              &amp; Finance Student Society — and I&apos;m on track to sit for
              the CPA exam upon graduation.
            </p>
            <p>
              Before accounting took over, I was a college football player
              at Pearl River Community College and Harding University. I was
              elected team captain at Pearl River and earned the National
              Football Foundation &amp; Hall of Fame Scholar Athlete Award —
              an honor that meant as much to me as anything I&apos;ve done in a
              classroom. That background shaped how I work: disciplined,
              accountable, and focused on executing when it counts. Those same
              values are what I bring to every client&apos;s books.
            </p>
            <p>
              When I&apos;m not in the books, you&apos;ll find me on the
              football field, in the gym, or deep in a rabbit hole about
              entrepreneurship, private equity, or acquisitions.
            </p>
            <p>
              If you&apos;re ready for books you can trust, I&apos;d love to
              work with you.
            </p>
          </div>
          <div className="mt-8">
            <CTAButton aria-label="Book a free consultation with Tyrus">
              Book a Free Consultation →
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
