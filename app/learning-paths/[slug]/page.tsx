import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LEARNING_PATHS } from "@/lib/learning-paths";
import { getPublishedPosts } from "@/lib/posts";
import { LearningPathDetail } from "@/components/learning/LearningPathDetail";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return LEARNING_PATHS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const path = LEARNING_PATHS.find((p) => p.slug === slug);
  if (!path) return {};
  return {
    title: `${path.title} Learning Path | EVPulse`,
    description: path.description,
  };
}

export default async function LearningPathDetailPage({ params }: Params) {
  const { slug } = await params;
  const path = LEARNING_PATHS.find((p) => p.slug === slug);
  if (!path) notFound();

  const allPosts = await getPublishedPosts();
  const postMap = new Map(allPosts.map((p) => [p.slug, p]));
  const articles = path.articleSlugs.map((s) => postMap.get(s) ?? null);

  return (
    <main className="lpd-page">
      <div className="lpd-hero">
        <div className="lpd-hero-inner">
          <a href="/learning-paths" className="lpd-back">← All Paths</a>
          <div className="lpd-hero-icon">{path.icon}</div>
          <h1 className="lpd-title">{path.title}</h1>
          <p className="lpd-subtitle">{path.description}</p>
          <div className="lpd-meta">
            <span>{path.articleSlugs.length} articles</span>
            <span className="lpd-meta-sep">·</span>
            <span>{path.estimatedHours}h estimated</span>
          </div>
        </div>
      </div>
      <div className="lpd-body">
        <LearningPathDetail pathSlug={path.slug} articles={articles} />
      </div>
    </main>
  );
}
