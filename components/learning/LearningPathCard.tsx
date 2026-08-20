import Link from "next/link";
import type { LearningPath } from "@/lib/learning-paths";

interface Props {
  path: LearningPath;
}

export function LearningPathCard({ path }: Props) {
  return (
    <Link href={`/learning-paths/${path.slug}`} className="lp-card">
      <div className="lp-card-icon">{path.icon}</div>
      <h2 className="lp-card-title">{path.title}</h2>
      <p className="lp-card-desc">{path.description}</p>
      <div className="lp-card-meta">
        <span className="lp-card-articles">{path.articleSlugs.length} articles</span>
        <span className="lp-card-sep">·</span>
        <span className="lp-card-hours">{path.estimatedHours}h estimated</span>
      </div>
      <span className="lp-card-cta">Start Path →</span>
    </Link>
  );
}
