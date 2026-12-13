import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/seo";
import { client } from "../../../sanity/lib/client";
import { allPostsQuery, categoriesQuery } from "../../../sanity/lib/queries";
import BlogsClient from "./BlogsClient";

export const metadata: Metadata = {
  title: "Intelligence & Insights | Nawa Digital Blog",
  description: "Navigating the digital frontier with strategic foresight and technical precision. Explore our latest thoughts on strategy, design, and engineering.",
  alternates: {
    canonical: getCanonicalUrl("/blogs"),
    languages: {
      en: getCanonicalUrl("/blogs"),
      ar: getCanonicalUrl("/ar/blogs"),
      "x-default": getCanonicalUrl("/blogs"),
    },
  },
};

export const revalidate = 60; // Revalidate every 60 seconds

export default async function BlogsPage() {
  let posts: any[] = [];
  let categories: any[] = [];
  try {
    const fetchedPosts = await client.fetch(allPostsQuery);
    const fetchedCategories = await client.fetch(categoriesQuery);
    posts = Array.isArray(fetchedPosts) ? fetchedPosts : [];
    categories = Array.isArray(fetchedCategories) ? fetchedCategories : [];
  } catch (error) {
    console.warn("Failed to fetch posts from Sanity:", error);
  }

  return (
    <>
      <main className="flex-grow pt-32 pb-section-padding-mobile sm:pb-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        {/* Page Header */}
        <header className="mb-16 md:mb-24 text-center mx-auto">
          <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-surface mb-6">
            Intelligence &amp; <span className="text-gradient-indigo">Insights</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto">
            Navigating the digital frontier with strategic foresight and technical precision. Explore our latest thoughts on strategy, design, and engineering.
          </p>
        </header>

        <BlogsClient initialPosts={posts} categories={categories} />
      </main>
    </>
  );
}
