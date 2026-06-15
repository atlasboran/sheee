import { MetadataRoute } from "next";
import { products } from "@/lib/data/products";
import { getAllSEOSlugs } from "@/lib/data/seo-pages";

const SITE_URL = "https://shelife.site";

export default function sitemap(): MetadataRoute.Sitemap {
  const seoSlugs = getAllSEOSlugs();

  return [
    // Homepage - highest priority
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    // Product pages - each one individually indexed
    ...products.map((p) => ({
      url: `${SITE_URL}/urun/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    // SEO landing pages
    ...seoSlugs.map((slug) => ({
      url: `${SITE_URL}/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // Auth pages
    {
      url: `${SITE_URL}/giris-yap`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/uye-ol`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.3,
    },
  ];
}
