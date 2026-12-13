import { groq } from 'next-sanity';

// Get all categories
export const categoriesQuery = groq`*[_type == "category"] {
  _id,
  title,
  "slug": slug.current
}`;

// Get all blog posts (for listing page - backward compatible, returns en by default)
export const allPostsQuery = groq`*[_type == "post" && (language == "en" || !defined(language))] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  "category": category->title,
  "authorName": author->name,
  "authorImage": author->image,
  "mainImage": mainImage,
  excerpt,
  publishedAt,
  estimatedReadTime,
  language
}`;

// Get blog posts by locale
export const postsByLocaleQuery = groq`*[_type == "post" && (language == $locale || (!defined(language) && $locale == "en"))] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  "category": category->title,
  "authorName": author->name,
  "authorImage": author->image,
  "mainImage": mainImage,
  excerpt,
  publishedAt,
  estimatedReadTime,
  language
}`;

// Lightweight query specifically for dynamic sitemap generation
export const sitemapPostsQuery = groq`*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
  "slug": slug.current,
  publishedAt,
  _updatedAt,
  language
}`;

// Get a single blog post by slug
export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  language,
  content,
  "category": category->title,
  "authorName": author->name,
  "authorRole": author->jobTitle,
  "authorImage": author->image,
  "authorBio": author->shortBio,
  "authorFullBio": author->fullBio,
  "authorSlug": author->slug.current,
  "mainImage": mainImage,
  excerpt,
  publishedAt,
  _updatedAt,
  estimatedReadTime,
  seoMetadata,
  faqs,
  "translatedSlug": coalesce(
    *[_type == "post" && _id == ^.translationOf._ref][0].slug.current,
    *[_type == "post" && translationOf._ref == ^._id][0].slug.current
  )
}`;

// Get a single blog post by slug and locale
export const postBySlugAndLocaleQuery = groq`*[_type == "post" && slug.current == $slug && (language == $locale || (!defined(language) && $locale == "en"))][0] {
  _id,
  title,
  "slug": slug.current,
  language,
  content,
  "category": category->title,
  "authorName": author->name,
  "authorRole": author->jobTitle,
  "authorImage": author->image,
  "authorBio": author->shortBio,
  "authorFullBio": author->fullBio,
  "authorSlug": author->slug.current,
  "mainImage": mainImage,
  excerpt,
  publishedAt,
  estimatedReadTime,
  seoMetadata,
  "translatedSlug": coalesce(
    *[_type == "post" && _id == ^.translationOf._ref][0].slug.current,
    *[_type == "post" && translationOf._ref == ^._id][0].slug.current
  )
}`;

// Get all slugs for static generation by locale
export const allSlugsByLocaleQuery = groq`*[_type == "post" && (language == $locale || (!defined(language) && $locale == "en"))] {
  "slug": slug.current
}`;

// Get an author and all their published posts by slug
export const authorProfileQuery = groq`*[_type == "author" && slug.current == $slug && isActive == true][0] {
  _id,
  name,
  "slug": slug.current,
  image,
  jobTitle,
  company,
  fullBio,
  socialLinks,
  "posts": *[_type == "post" && references(^._id)] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    "category": category->title,
    "mainImage": mainImage,
    excerpt,
    publishedAt,
    estimatedReadTime
  }
}`;
