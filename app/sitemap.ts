import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://caption.masfiqul.me";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/generate`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/saved`, changeFrequency: "monthly", priority: 0.4 },
  ];
}
