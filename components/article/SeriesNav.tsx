import Link from "next/link";
import type { SeriesEntry } from "@/lib/series-config";
import type { PostRecord } from "@/types/post";

interface Props {
  series: SeriesEntry;
  partIndex: number;
  currentSlug: string;
  allPosts: PostRecord[];
}

export function SeriesNav({ series, partIndex, currentSlug, allPosts }: Props) {
  const total = series.slugs.length;
  const prevSlug = partIndex > 0 ? series.slugs[partIndex - 1] : null;
  const nextSlug = partIndex < total - 1 ? series.slugs[partIndex + 1] : null;

  const postMap = new Map(allPosts.map((p) => [p.slug, p]));
  const prevPost = prevSlug ? postMap.get(prevSlug) : null;
  const nextPost = nextSlug ? postMap.get(nextSlug) : null;

  return (
    <section className="series-nav" aria-labelledby="series-heading">
      <div className="series-nav-meta">
        <span className="series-nav-label">
          Part {partIndex + 1} of {total} — {series.name}
        </span>
        <p className="series-nav-desc">{series.description}</p>
      </div>

      <ol className="series-nav-list">
        {series.slugs.map((slug, idx) => {
          const post = postMap.get(slug);
          const isCurrent = slug === currentSlug;
          return (
            <li key={slug} className={`series-nav-item${isCurrent ? " sni-current" : ""}`}>
              <span className="sni-num">{idx + 1}</span>
              {post ? (
                <Link href={`/blog/${slug}`} className="sni-link">
                  {post.title}
                  {isCurrent && <span className="sni-you"> ← you are here</span>}
                </Link>
              ) : (
                <span className="sni-link sni-unavailable">Part {idx + 1}</span>
              )}
            </li>
          );
        })}
      </ol>

      {(prevPost || nextPost) && (
        <div className="series-nav-links">
          {prevPost && (
            <Link href={`/blog/${prevPost.slug}`} className="series-nav-link snl-prev">
              <span className="snl-dir">← Previous</span>
              <span className="snl-title">{prevPost.title}</span>
            </Link>
          )}
          {nextPost && (
            <Link href={`/blog/${nextPost.slug}`} className="series-nav-link snl-next">
              <span className="snl-dir">Next →</span>
              <span className="snl-title">{nextPost.title}</span>
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
