import { getPublicSupabaseClient } from "@/lib/supabase/public";
import type { PostRecord } from "@/types/post";
import fs from "fs";
import path from "path";

const SEED_DIR = path.resolve(process.cwd(), "seed-export");

type SeedPost = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  tags: string[];
  tier: string;
  published: boolean;
  cover_url: string;
  pullquote: string;
  stats: Array<{ value: string; label: string }>;
  references: Array<{ title: string; url: string }>;
  reading_time: number;
  created_at: string;
  updated_at: string;
  faqs: Array<{ question: string; answer: string }>;
  markdown: string;
  content: Record<string, unknown> | null;
};

function seedToPostRecord(seed: SeedPost): PostRecord {
  return {
    id: `seed-${seed.slug}`,
    title: seed.title,
    slug: seed.slug,
    excerpt: seed.excerpt || null,
    category: seed.category || null,
    tags: seed.tags || null,
    tier: (seed.tier || "intermediate") as PostRecord["tier"],
    published: seed.published ?? true,
    cover_url: seed.cover_url || null,
    pullquote: seed.pullquote || null,
    stats: seed.stats || null,
    references: seed.references || null,
    reading_time: seed.reading_time || null,
    created_at: seed.created_at,
    updated_at: seed.updated_at,
    faqs: seed.faqs || null,
    markdown_content: seed.markdown || null,
    content: seed.content ? JSON.stringify(seed.content) : null,
  };
}

function loadSeedPosts(): PostRecord[] {
  try {
    if (!fs.existsSync(SEED_DIR)) return [];
    const files = fs.readdirSync(SEED_DIR).filter((f) => f.endsWith(".json") && f !== "manifest.json");
    const posts: PostRecord[] = [];
    for (const file of files) {
      try {
        const raw = JSON.parse(fs.readFileSync(path.join(SEED_DIR, file), "utf-8"));
        if (raw.published !== false) posts.push(seedToPostRecord(raw));
      } catch { /* skip corrupt files */ }
    }
    return posts;
  } catch {
    return [];
  }
}

// Feed and sitemap recovery uses the same public, bundled articles as the archive.
export function publishedArchive() {
  return loadSeedPosts().filter(post => post.published && post.slug && post.title)
    .sort((a,b) => Date.parse(b.created_at) - Date.parse(a.created_at) || a.slug.localeCompare(b.slug));
}

function loadSeedPostBySlug(slug: string): PostRecord | null {
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;
  const filename = slug === "ioniq-5-800V-charging-behavior-review"
    ? "ioniq-5-800-charging-behavior-review" : slug;
  try {
    const filepath = path.join(SEED_DIR, `${filename}.json`);
    if (!fs.existsSync(filepath)) return null;
    const raw = JSON.parse(fs.readFileSync(filepath, "utf-8")) as SeedPost;
    if (raw.published === false) return null;
    return seedToPostRecord(raw);
  } catch {
    return null;
  }
}

const categoryAliases: Record<string, string> = {
  post: "cell-chemistry",
  "cell-chemistry": "cell-chemistry",
  "deep-dive": "bms-design",
  "bms-design": "bms-design",
  benchmark: "ev-benchmarks",
  "ev-benchmarks": "ev-benchmarks",
  review: "vehicle-reviews",
  "vehicle-reviews": "vehicle-reviews",
  standards: "standards",
  news: "news",
};

export function canonicalCategory(category?: string | null) {
  const key = (category ?? "post").trim().toLowerCase();
  return categoryAliases[key] ?? key;
}

// The same project-wide quota restriction also blocks public Storage downloads.
// Only adjust the rendered copy. A successful read restores the original cover.
function archiveCover(post: PostRecord, status: number, message: string): PostRecord {
  if (status !== 402 && !message.includes("exceed_egress_quota")) return post;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
  if (!base || !post.cover_url?.startsWith(base + "/storage/v1/object/public/")) return post;
  return { ...post, cover_url: null };
}

// Bounded per warm server instance. Only two public lists, never user queries,
// individual slugs, signup checks or authenticated data.
const listColumns = "id,created_at,updated_at,title,slug,excerpt,cover_url,category,tags,published,reading_time,tier,pullquote,stats";
const lists = new Map<boolean, { until: number; rows: PostRecord[] }>();
const pending = new Map<boolean, Promise<PostRecord[]>>();
let quotaRetryAt = 0;

function noteQuota(status: number, message: string) {
  if (status === 402 || message.includes("exceed_egress_quota")) {
    quotaRetryAt = Date.now() + 60_000;
    lists.clear();
  }
}

async function readPosts(fullText: boolean): Promise<PostRecord[]> {
  const now = Date.now();
  if (now < quotaRetryAt) return loadSeedPosts().map(post => archiveCover(post, 402, ""));
  const cached = lists.get(fullText);
  if (cached && now < cached.until) return structuredClone(cached.rows);
  let request = pending.get(fullText);
  if (!request) {
    request = fetchPublishedList(fullText).finally(() => pending.delete(fullText));
    pending.set(fullText, request);
  }
  return structuredClone(await request);
}

async function fetchPublishedList(fullText: boolean): Promise<PostRecord[]> {
  const supabase = getPublicSupabaseClient();
  const { data, error, status } = await supabase
    .from("posts")
    .select(fullText ? listColumns + ",content" : listColumns)
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error) {
    noteQuota(status, error.message ?? "");
    console.error("getPublishedPosts error:", error.message);
    return loadSeedPosts().map(post => archiveCover(post, status, error.message ?? ""));
  }

  // If Supabase returned no rows (e.g. table was cleared), serve from seed files
  const posts = (data ?? []) as unknown as PostRecord[];
  if (posts.length === 0) return loadSeedPosts();
  if (Date.now() >= quotaRetryAt) {
    lists.set(fullText, { until: Date.now() + 60_000, rows: posts });
  }
  return posts;
}

export async function getPublishedPosts(): Promise<PostRecord[]> {
  const posts = await readPosts(false);
  return posts.map(post => ({ ...post, content: null, markdown_content: null, faqs: null, references: null }));
}

export async function getPublishedPostBySlug(slug: string) {
  // Preserve the published spelling in the sitemap and accept lowercase inbound links.
  const normalized = slug.trim().toLowerCase();
  const lookupSlug = normalized === "ioniq-5-800v-charging-behavior-review"
    ? "ioniq-5-800V-charging-behavior-review"
    : normalized;
  if (Date.now() < quotaRetryAt) {
    const archived = loadSeedPostBySlug(lookupSlug);
    if (archived) return archiveCover(archived, 402, "");
    // A new article may not have a bundled copy. Always try the live lookup.
  }
  const supabase = getPublicSupabaseClient();
  const { data, error, status } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", lookupSlug)
    .eq("published", true)
    .single();

  if (error) {
    noteQuota(status, error.message ?? "");
    console.error("getPublishedPostBySlug Supabase error:", error.message, "slug:", slug);
    const seedPost = loadSeedPostBySlug(lookupSlug);
    if (seedPost) {
      console.log("✓ Loaded from seed:", slug);
      return archiveCover(seedPost, status, error.message ?? "");
    }
    console.error("✗ Not found in seed either:", slug);
    return null;
  }

  console.log("✓ Loaded from Supabase:", slug);
  return data as PostRecord;
}

export async function getPublishedPostsByCategory(category: string) {
  const posts = await getPublishedPosts();
  const requested = canonicalCategory(category);
  return posts.filter((post) => canonicalCategory(post.category) === requested);
}

export async function searchPublishedPosts(query: string) {
  const keyword = query.trim().toLowerCase();
  if (!keyword) return [] as PostRecord[];

  const posts = await readPosts(true);
  return posts.filter((post) => {
    const hay = [
      post.title,
      post.excerpt ?? "",
      post.content ?? "",
      post.category ?? "",
      Array.isArray(post.tags) ? post.tags.join(" ") : typeof post.tags === "string" ? post.tags : "",
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(keyword);
  });
}
