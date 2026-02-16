import { createClient, type SanityClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2024-01-01";

let _client: SanityClient | null = null;

function getClient(): SanityClient | null {
  if (!projectId) return null;
  if (!_client) {
    _client = createClient({ projectId, dataset, apiVersion, useCdn: true });
  }
  return _client;
}

function getBuilder() {
  const c = getClient();
  return c ? imageUrlBuilder(c) : null;
}

export function urlFor(source: { _type: string; asset?: { _ref: string } }) {
  const builder = getBuilder();
  return builder ? builder.image(source) : { width: () => ({ height: () => ({ url: () => "" }) }) };
}

export interface SanityPost {
  _id: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  body?: unknown;
  publishedAt?: string;
  mainImage?: { _type: string; asset?: { _ref: string } };
}

const postFields = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  body,
  publishedAt,
  mainImage
`;

export async function getPosts(): Promise<SanityPost[]> {
  const client = getClient();
  if (!client) return [];
  const query = `*[_type == "post"] | order(publishedAt desc) { ${postFields} }`;
  const data = await client.fetch<SanityPost[]>(query);
  return data;
}

export async function getPostBySlug(slug: string): Promise<SanityPost | null> {
  const client = getClient();
  if (!client) return null;
  const query = `*[_type == "post" && slug.current == $slug][0] { ${postFields} }`;
  const data = await client.fetch<SanityPost | null>(query, { slug });
  return data;
}

export async function getAllPostSlugs(): Promise<string[]> {
  const client = getClient();
  if (!client) return [];
  const query = `*[_type == "post"].slug.current`;
  const data = await client.fetch<string[]>(query);
  return data ?? [];
}
