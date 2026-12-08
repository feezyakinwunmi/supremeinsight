import type { MetadataRoute } from "next";
import { OPINION_SLUG } from "@/lib/topics";
import { getAllPublishedSlugs, getDepartments } from "@/lib/queries";
import { siteUrl } from "@/lib/utils";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const [posts, departments] = await Promise.all([getAllPublishedSlugs(), getDepartments()]);
  return [
    { url: base, changeFrequency: "daily", priority: 1 },
    { url: `${base}/opinion`, changeFrequency: "daily", priority: 0.7 },
    { url: `${base}/newsletter`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/write-for-us`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.1 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.1 },
    ...departments.filter((d) => d.slug !== OPINION_SLUG).map((d) => ({ url: `${base}/section/${d.slug}`, changeFrequency: "daily" as const, priority: 0.7 })),
    ...posts.map((p) => ({
      url: `${base}/post/${p.slug}`,
      lastModified: p.published_at ? new Date(p.published_at) : undefined,
      priority: 0.8,
    })),
  ];
}
