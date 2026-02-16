import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getPostBySlug, getAllPostSlugs, urlFor } from "@/lib/sanity";
import { PortableText } from "@/components/PortableText";
import { CTAButton } from "@/components/CTAButton";
import { BlogPostingJsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  const title = post.title ?? "Blog post";
  const description =
    (post.excerpt && post.excerpt.slice(0, 160)) ||
    "Read more on the Magnolia Advisory Group blog.";
  return {
    title,
    description,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";
  const postUrl = `${baseUrl}/blog/${slug}`;

  const imageSrc =
    post.mainImage && post.mainImage.asset
      ? urlFor(post.mainImage).width(800).height(450).url()
      : null;

  return (
    <div className="min-h-screen">
      <BlogPostingJsonLd
        title={post.title ?? "Blog post"}
        description={post.excerpt ?? ""}
        datePublished={post.publishedAt ?? new Date().toISOString()}
        url={postUrl}
      />
      <article className="page-section max-w-3xl">
        <Link
          href="/blog"
          className="text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          ← Back to blog
        </Link>
        <h1 className="page-title mt-4">
          {post.title ?? "Untitled"}
        </h1>
        {post.publishedAt && (
          <time
            dateTime={post.publishedAt}
            className="mt-2 block text-stone-500"
          >
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        )}
        {imageSrc && (
          <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-lg bg-stone-100">
            <Image
              src={imageSrc}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
            />
          </div>
        )}
        <div className="mt-8">
          <PortableText value={post.body} />
        </div>
        <div className="mt-12 border-t border-stone-200/80 pt-8">
          <CTAButton>Book a Free Consultation</CTAButton>
        </div>
      </article>
    </div>
  );
}
