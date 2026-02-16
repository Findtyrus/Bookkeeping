import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/85"
      role="banner"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 font-serif text-lg font-semibold tracking-tight text-stone-900 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 rounded"
          aria-label="Home"
        >
          Magnolia Advisory Group
        </Link>
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-sm font-medium text-stone-600 hover:text-stone-900 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 rounded"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="shrink-0">
          <Link
            href="/book"
            className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 transition-colors whitespace-nowrap"
            aria-label="Book a free consultation"
          >
            Book a Free Consultation
          </Link>
        </div>
      </div>
      {/* Mobile nav */}
      <div className="border-t border-stone-200/80 px-4 py-3 md:hidden">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {navLinks.slice(0, 4).map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-sm text-stone-600 hover:text-stone-900"
            >
              {label}
            </Link>
          ))}
          <Link href="/blog" className="text-sm text-stone-600 hover:text-stone-900">
            Blog
          </Link>
          <Link href="/contact" className="text-sm text-stone-600 hover:text-stone-900">
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
