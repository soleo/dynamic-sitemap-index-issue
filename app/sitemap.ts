import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

/**
 * Generate multiple sitemaps for better organization and indexing
 * See: https://nextjs.org/docs/app/api-reference/functions/generate-sitemaps
 *
 * This creates:
 * - /sitemap.xml - Sitemap index
 * - /sitemap/pages.xml - Static pages
 */
export async function generateSitemaps() {
  return [{ id: "pages" }];
}

export default async function sitemap(props: {
  id: Promise<string>;
}): Promise<MetadataRoute.Sitemap> {
  const id = await props.id;
  const baseUrl = BASE_URL;

  switch (id) {
    case "pages":
      return getStaticPages(baseUrl);

    default:
      return [];
  }
}

/**
 * Static pages sitemap
 */
function getStaticPages(baseUrl: string): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/about", priority: 1.0, changeFrequency: "monthly" as const },
  ];

  const now = new Date();
  return pages.map((page) => ({
    url: `${baseUrl}${page.path}`,
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
