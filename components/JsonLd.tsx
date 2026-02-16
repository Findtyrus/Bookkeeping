export function LocalBusinessJsonLd() {
  const json = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Magnolia Advisory Group",
    description:
      "Professional bookkeeping for small businesses and entrepreneurs. Magnolia Advisory Group — 100% satisfaction in month one or you don't pay.",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export function ProfessionalServiceJsonLd() {
  const json = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Magnolia Advisory Group",
    description:
      "Magnolia Advisory Group — monthly bookkeeping, cleanup and catch-up, and consulting and training for small businesses.",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export function BlogPostingJsonLd({
  title,
  description,
  datePublished,
  url,
}: {
  title: string;
  description: string;
  datePublished: string;
  url: string;
}) {
  const json = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished,
    url,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}
