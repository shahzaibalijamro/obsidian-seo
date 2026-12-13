import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/seo";
import { client } from "../../../../sanity/lib/client";
import { postsByLocaleQuery, categoriesQuery } from "../../../../sanity/lib/queries";
import BlogsClient from "@/app/blogs/BlogsClient";

export const metadata: Metadata = {
  title: "الرؤى والتحليلات الرقمية | مدونة نوى",
  description: "استكشف أحدث المقالات والرؤى المتخصصة في التسويق الرقمي، الذكاء الاصطناعي، واستراتيجيات النمو في السوق السعودي والخليجي.",
  alternates: {
    canonical: getCanonicalUrl("/ar/blogs"),
    languages: {
      en: getCanonicalUrl("/blogs"),
      ar: getCanonicalUrl("/ar/blogs"),
      "x-default": getCanonicalUrl("/blogs"),
    },
  },
};

export const revalidate = 60; // Revalidate every 60 seconds

export default async function ArabicBlogsPage() {
  let posts: any[] = [];
  let categories: any[] = [];

  try {
    posts = await client.fetch(postsByLocaleQuery, { locale: "ar" });
    categories = await client.fetch(categoriesQuery);
  } catch (error) {
    console.warn("Failed to fetch Arabic posts from Sanity:", error);
  }

  return (
    <main className="flex-grow pt-32 pb-section-padding-mobile sm:pb-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      {/* Page Header */}
      <header className="mb-16 md:mb-24 text-center mx-auto">
        <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-surface mb-6">
          الرؤى و<span className="text-gradient-indigo">التحليلات الرقمية</span>
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto">
          استكشف أحدث المقالات والرؤى المتخصصة في التسويق الرقمي، الذكاء الاصطناعي، واستراتيجيات النمو في السوق السعودي والخليجي.
        </p>
      </header>

      <BlogsClient initialPosts={posts} categories={categories} locale="ar" />
    </main>
  );
}
