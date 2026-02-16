import { PortableText as PortableTextReact, type PortableTextBlock } from "@portabletext/react";

interface PortableTextProps {
  value: unknown;
}

export function PortableText({ value }: PortableTextProps) {
  if (!value) return null;
  const blocks = value as PortableTextBlock | PortableTextBlock[];
  return (
    <div className="prose prose-neutral max-w-none prose-headings:font-semibold prose-a:text-primary-600 prose-a:no-underline hover:prose-a:underline">
      <PortableTextReact
        value={blocks}
        components={{
          block: {
            h2: ({ children }) => (
              <h2 className="mt-8 mb-4 text-xl font-semibold text-stone-900">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="mt-6 mb-3 text-lg font-semibold text-stone-900">
                {children}
              </h3>
            ),
          },
        }}
      />
    </div>
  );
}
