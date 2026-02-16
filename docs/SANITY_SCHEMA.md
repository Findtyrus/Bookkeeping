# Sanity schema for blog

Create a Sanity project at [sanity.io](https://sanity.io), then in your studio add a document type `post` with:

- **title** (string, required)
- **slug** (slug, required, from title)
- **excerpt** (text)
- **body** (block content / array of blocks)
- **publishedAt** (datetime)
- **mainImage** (image)

In the Sanity Studio schema (e.g. `schemas/post.ts`):

```js
export default {
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', validation: Rule => Rule.required() },
    { name: 'slug', type: 'slug', options: { source: 'title' }, validation: Rule => Rule.required() },
    { name: 'excerpt', type: 'text' },
    { name: 'body', type: 'array', of: [{ type: 'block' }] },
    { name: 'publishedAt', type: 'datetime' },
    { name: 'mainImage', type: 'image' },
  ],
}
```

Add your project ID and dataset to `.env.local` (see `.env.example`). The Next.js app will fetch posts with GROQ and render them on `/blog` and `/blog/[slug]`.
