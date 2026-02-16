import Link from "next/link";

const footerLinks = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer
      className="border-t border-stone-200/80 bg-white/60"
      role="contentinfo"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-serif text-lg font-semibold text-stone-900">Magnolia Advisory Group</p>
            <p className="mt-1 text-sm text-stone-600">
              100% satisfaction in month one or you don&apos;t pay.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm text-stone-600 hover:text-stone-900 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 rounded"
                >
                  {label}
                </Link>
              ))}
            </nav>
            <Link
              href="/book"
              className="inline-flex w-fit items-center justify-center rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 transition-colors"
              aria-label="Book a free consultation"
            >
              Book a Free Consultation
            </Link>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-stone-200/80">
          <p className="text-sm text-stone-500">
            © {new Date().getFullYear()} Magnolia Advisory Group. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
