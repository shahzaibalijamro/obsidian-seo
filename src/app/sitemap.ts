import type { MetadataRoute } from 'next';
import { SITE_URL, getCanonicalUrl } from '@/lib/seo';
import { client } from '../../sanity/lib/client';
import { allPostsQuery, postsByLocaleQuery } from '../../sanity/lib/queries';
import { groq } from 'next-sanity';
import { remainingServices } from '@/data/remaining-services';
import { industryPages } from '@/data/industries';
import { locationPages } from '@/data/locations';
import { caseStudiesData } from '@/data/case-studies';

// Dedicated standalone service slugs
const dedicatedServiceSlugs = [
  'ai-integration',
  'app-development',
  'content-marketing',
  'content-writing',
  'search-engine-marketing',
  'search-engine-optimization',
  'social-media-management',
  'social-media-marketing',
  'software-development',
  'web-development',
  'wordpress-development',
];

const authorsWithPostsQuery = groq`*[_type == "author" && isActive == true && count(*[_type == "post" && references(^._id)]) > 0] {
  "slug": slug.current,
  _updatedAt
}`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const currentDate = new Date();

  // Helper to create bilingual sitemap entry
  const createBilingualEntries = (
    path: string,
    changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never',
    priority: number
  ): MetadataRoute.Sitemap => {
    const cleanPath = path === '/' ? '' : path;
    return [
      {
        url: getCanonicalUrl(cleanPath || '/'),
        lastModified: currentDate,
        changeFrequency,
        priority,
      },
      {
        url: getCanonicalUrl(`/ar${cleanPath}`),
        lastModified: currentDate,
        changeFrequency,
        priority,
      },
    ];
  };

  // 1. Static Core Pages (English & Arabic)
  const staticRoutes: MetadataRoute.Sitemap = [
    ...createBilingualEntries('/', 'weekly', 1.0),
    ...createBilingualEntries('/about', 'monthly', 0.8),
    ...createBilingualEntries('/contact', 'monthly', 0.8),
    ...createBilingualEntries('/blogs', 'daily', 0.9),
    ...createBilingualEntries('/case-studies', 'monthly', 0.8),
    ...createBilingualEntries('/industries', 'monthly', 0.8),
    ...createBilingualEntries('/locations', 'monthly', 0.8),
    ...createBilingualEntries('/privacy', 'yearly', 0.3),
    ...createBilingualEntries('/terms', 'yearly', 0.3),
  ];

  // 2. Dedicated Service Pages (English & Arabic)
  const dedicatedServiceRoutes: MetadataRoute.Sitemap = dedicatedServiceSlugs.flatMap((slug) =>
    createBilingualEntries(`/services/${slug}`, 'monthly', 0.85)
  );

  // 3. Remaining Services (English & Arabic)
  const remainingServiceRoutes: MetadataRoute.Sitemap = remainingServices.flatMap(({ slug }) =>
    createBilingualEntries(`/services/${slug}`, 'monthly', 0.8)
  );

  // 4. Industry Pages (English & Arabic)
  const industryRoutes: MetadataRoute.Sitemap = industryPages.flatMap(({ slug }) =>
    createBilingualEntries(`/industries/${slug}`, 'monthly', 0.75)
  );

  // 5. Location City Pages (English & Arabic)
  const locationRoutes: MetadataRoute.Sitemap = locationPages.flatMap(({ slug }) =>
    createBilingualEntries(`/locations/${slug}`, 'monthly', 0.75)
  );

  // 6. Case Studies Details (English & Arabic)
  const caseStudyRoutes: MetadataRoute.Sitemap = caseStudiesData.flatMap(({ id }) =>
    createBilingualEntries(`/case-studies/${id}`, 'monthly', 0.7)
  );

  // 7. Blog Posts from Sanity (English and Arabic posts)
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const enPosts = await client.fetch(allPostsQuery);
    if (Array.isArray(enPosts)) {
      const enRoutes = enPosts
        .filter((post: any) => post?.slug)
        .map((post: any) => ({
          url: getCanonicalUrl(`/blogs/${post.slug}`),
          lastModified: post.publishedAt ? new Date(post.publishedAt) : currentDate,
          changeFrequency: 'monthly' as const,
          priority: 0.7,
        }));
      blogRoutes.push(...enRoutes);
    }

    const arPosts = await client.fetch(postsByLocaleQuery, { locale: 'ar' });
    if (Array.isArray(arPosts)) {
      const arRoutes = arPosts
        .filter((post: any) => post?.slug)
        .map((post: any) => ({
          url: getCanonicalUrl(`/ar/blogs/${post.slug}`),
          lastModified: post.publishedAt ? new Date(post.publishedAt) : currentDate,
          changeFrequency: 'monthly' as const,
          priority: 0.7,
        }));
      blogRoutes.push(...arRoutes);
    }
  } catch (error) {
    console.error('Failed to fetch blog posts for sitemap:', error);
  }

  // 8. Authors from Sanity (only active authors with at least one published post)
  let authorRoutes: MetadataRoute.Sitemap = [];
  try {
    const authors = await client.fetch(authorsWithPostsQuery);
    if (Array.isArray(authors)) {
      authorRoutes = authors
        .filter((author: any) => author?.slug)
        .map((author: any) => ({
          url: getCanonicalUrl(`/insights/authors/${author.slug}`),
          lastModified: author._updatedAt ? new Date(author._updatedAt) : currentDate,
          changeFrequency: 'monthly' as const,
          priority: 0.6,
        }));
    }
  } catch (error) {
    console.error('Failed to fetch authors for sitemap:', error);
  }

  return [
    ...staticRoutes,
    ...dedicatedServiceRoutes,
    ...remainingServiceRoutes,
    ...industryRoutes,
    ...locationRoutes,
    ...caseStudyRoutes,
    ...blogRoutes,
    ...authorRoutes,
  ];
}
