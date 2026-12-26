import type { Metadata } from "next";

/** Builds the search and link-preview metadata that every project page shares. */
export function createProjectMetadata({ path, title, metaDescription }: { path: string; title: string; metaDescription: string }): Metadata {
  const images = ["/images/profile/portrait.jpg"];

  return {
    title,
    description: metaDescription,
    alternates: { canonical: path },
    openGraph: { type: "article", url: path, title, description: metaDescription, images },
    twitter: { card: "summary_large_image", title, description: metaDescription, images },
  };
}
