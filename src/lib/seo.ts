import type { Metadata } from 'next';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://nawadigital.me';

/**
 * Returns a fully qualified canonical URL for a given relative path.
 * Normalizes leading slashes and ensures no trailing slashes on subpages.
 */
export function getCanonicalUrl(path: string = ''): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (cleanPath === '/' || cleanPath === '') {
    return `${SITE_URL}/`;
  }
  // Strip any trailing slash for subpaths
  const normalized = cleanPath.endsWith('/') ? cleanPath.slice(0, -1) : cleanPath;
  return `${SITE_URL}${normalized}`;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  locale?: 'en' | 'ar';
}

/**
 * Generates consistent Metadata object with self-referencing canonical URL
 * and reciprocal hreflang alternate language tags.
 */
export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  locale = 'en',
}: PageMetadataOptions): Metadata {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const enPath = cleanPath.replace(/^\/ar(\/|$)/, '$1') || '/';
  const arPath = enPath === '/' ? '/ar' : `/ar${enPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: getCanonicalUrl(locale === 'ar' ? arPath : enPath),
      languages: {
        en: getCanonicalUrl(enPath),
        ar: getCanonicalUrl(arPath),
        'x-default': getCanonicalUrl(enPath),
      },
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
