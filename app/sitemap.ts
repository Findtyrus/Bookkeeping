import { MetadataRoute } from "next";
import { getAllPostSlugs } from "@/lib/sanity";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

const staticPaths = [
  "",
  "/services",
  "/services/cleanup",
  "/pricing",
  "/how-it-works",
  "/about",
  "/blog",
  "/contact",
  "/book",
  "/thank-you",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllPostSlugs();
  const blogEntries = slugs.map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/blog" ? 0.9 : 0.8,
  }));

  return [...staticEntries, ...blogEntries];
}
