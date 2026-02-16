import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/sanity";
import { CTAButton } from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Tips and insights on bookkeeping, small business finance, and staying tax-ready.",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen">
      <section className="page-section">
        <h1 className="page-title">
          Blog
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-stone-600">
          Tips and insights on bookkeeping and small business finance.
        </p>
      </section>

      <section
        className="page-section pt-0 pb-16 sm:pb-20"
        aria-label="Blog posts"
      >
        {posts.length === 0 ? (
          <p className="text-stone-600">No posts yet. Check back soon.</p>
        ) : (
          <ul className="space-y-8">
            {posts.map((post) => (
              <li key={post._id}>
                <article className="card p-6">
                  <h2 className="section-title text-xl sm:text-2xl">
                    <Link
                      href={`/blog/${post.slug ?? post._id}`}
                      className="hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 rounded"
                    >
                      {post.title ?? "Untitled"}
                    </Link>
                  </h2>
                  {post.publishedAt && (
                    <time
                      dateTime={post.publishedAt}
                      className="mt-1 block text-sm text-stone-500"
                    >
                      {new Date(post.publishedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  )}
                  {post.excerpt && (
                    <p className="mt-2 text-stone-600">{post.excerpt}</p>
                  )}
                  <Link
                    href={`/blog/${post.slug ?? post._id}`}
                    className="mt-3 inline-block text-sm font-medium text-primary-600 hover:text-primary-700"
                  >
                    Read more →
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-12 text-center">
          <CTAButton>Book a Free Consultation</CTAButton>
        </div>
      </section>
    </div>
  );
}
