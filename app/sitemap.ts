import { publishedArchive } from "@/lib/posts";
import { MetadataRoute } from "next";
import { getPublicSupabaseClient } from "@/lib/supabase/public";

export const dynamic = "force-dynamic";

const CALCULATOR_SLUGS = [
  "pack-size", "heat-generation", "cooling-plate", "bus-bar",
  "bms-window-checker", "charging-time", "cell-comparison",
  "range-estimator", "soc-estimator",
  "ev-vs-petrol", "charging-cost-india", "fame-subsidy",
  "ev-solar", "battery-health",
];

const CATEGORY_SLUGS = [
  "cell-chemistry", "bms-design", "ev-benchmarks",
  "vehicle-reviews", "standards", "news",
  "thermal", "charging",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://www.evpulse.co.in";

  const supabase = getPublicSupabaseClient();
  const { data: live, error } = await supabase
    .from("posts")
    .select("slug, updated_at, created_at")
    .eq("published", true) as unknown as { data: { slug: string; updated_at: string | null; created_at: string }[] | null; error: unknown };
  const posts = error ? publishedArchive() : live;

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/blogs`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/calculators`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/search`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.5 },
    { url: `${baseUrl}/glossary`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    {
      url: `${baseUrl}/standards`,
      images: [`${baseUrl}/evpulse-ais-156-vs-038.png`],
      lastModified: new Date("2026-12-27T02:30:00Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const calculatorPages: MetadataRoute.Sitemap = CALCULATOR_SLUGS.map((slug) => ({
    url: `${baseUrl}/calculators/${slug}`,
    ...(slug === "charging-cost-india" ? { images: [`${baseUrl}/ev-home-charging-cost-india-100-km.png`] } : {}),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categoryPages: MetadataRoute.Sitemap = CATEGORY_SLUGS.map((slug) => ({
    url: `${baseUrl}/category/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const blogPages: MetadataRoute.Sitemap = (posts ?? []).map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.slug === "ais-156" && post.updated_at === "2026-04-08T05:52:39.009693+00:00"
      ? new Date("2026-12-26T02:35:00Z")
      : new Date(post.updated_at || post.created_at),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...staticPages,
    { url: `${baseUrl}/ev-quiz`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/resources/battery-loss`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/resources/bms-team-challenge`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/ev-battery-equivalent-full-cycles-worksheet.pdf`, priority: 0.7 },
    { url: `${baseUrl}/ev-ac-charging-time-challenge.html`, priority: 0.8 },
    { url: `${baseUrl}/ev-coolant-flow-lab.html`, priority: 0.8 },
    { url: `${baseUrl}/ev-charging-curve-cards.html`, priority: 0.8 },
    ...calculatorPages,
    ...categoryPages,
    ...blogPages,
  ];
}
