"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { PostRecord } from "@/types/post";

const TIER_LABELS: Record<string, string> = {
  basic: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  expert: "Expert",
  master: "Master",
};

interface Props {
  pathSlug: string;
  articles: (PostRecord | null)[];
}

export function LearningPathDetail({ pathSlug, articles }: Props) {
  const storageKey = `lp-progress-${pathSlug}`;
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setCompleted(new Set(JSON.parse(raw) as string[]));
    } catch { /* ignore */ }
  }, [storageKey]);

  function toggleComplete(slug: string) {
    setCompleted((prev) => {
      const next = new Set(prev);
      next.has(slug) ? next.delete(slug) : next.add(slug);
      try {
        localStorage.setItem(storageKey, JSON.stringify([...next]));
      } catch { /* ignore */ }
      return next;
    });
  }

  const completedCount = articles.filter((a) => a && completed.has(a.slug)).length;
  const total = articles.length;
  const pct = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  return (
    <div className="lpd-detail">
      {/* Progress bar */}
      <div className="lpd-progress-wrap">
        <div className="lpd-progress-bar">
          <div className="lpd-progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="lpd-progress-label">
          {completedCount} / {total} completed ({pct}%)
        </span>
      </div>

      {/* Article list */}
      <ol className="lpd-list">
        {articles.map((article, idx) => {
          if (!article) {
            return (
              <li key={idx} className="lpd-item lpd-item-unavailable">
                <span className="lpd-num">{idx + 1}</span>
                <span className="lpd-article-title lpd-unavail-text">Article not yet available</span>
              </li>
            );
          }
          const done = completed.has(article.slug);
          return (
            <li key={article.slug} className={`lpd-item${done ? " lpd-item-done" : ""}`}>
              <button
                className={`lpd-check${done ? " lpd-check-done" : ""}`}
                onClick={() => toggleComplete(article.slug)}
                aria-label={done ? "Mark as incomplete" : "Mark as complete"}
                title={done ? "Mark as incomplete" : "Mark as complete"}
              >
                {done ? "✓" : ""}
              </button>
              <span className="lpd-num">{idx + 1}</span>
              <div className="lpd-article-info">
                <Link href={`/blog/${article.slug}`} className="lpd-article-title">
                  {article.title}
                </Link>
                <div className="lpd-article-meta">
                  {article.tier && (
                    <span className={`lpd-tier t-${article.tier}`}>
                      {TIER_LABELS[article.tier] ?? article.tier}
                    </span>
                  )}
                  {article.reading_time && (
                    <span className="lpd-time">{article.reading_time} min</span>
                  )}
                </div>
                {article.excerpt && (
                  <p className="lpd-excerpt">{article.excerpt}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {completedCount === total && total > 0 && (
        <div className="lpd-complete-banner">
          🎉 Path complete! You&apos;ve finished all {total} articles.
        </div>
      )}
    </div>
  );
}
