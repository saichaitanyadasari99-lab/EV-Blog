import type { Metadata } from "next";
import { LEARNING_PATHS } from "@/lib/learning-paths";
import { LearningPathCard } from "@/components/learning/LearningPathCard";

export const metadata: Metadata = {
  title: "Learning Paths | EVPulse",
  description: "Structured learning paths for EV engineers — BMS Engineer, Battery Chemist, Thermal Engineer, EV Systems, and Charging Infrastructure.",
};

export default function LearningPathsPage() {
  return (
    <main className="lp-page">
      <div className="lp-hero">
        <div className="lp-hero-inner">
          <span className="lp-eyebrow">Structured Learning</span>
          <h1 className="lp-title">Learning Paths</h1>
          <p className="lp-subtitle">
            Curated article sequences for specific EV engineering roles. Go from beginner to expert, one article at a time.
          </p>
        </div>
      </div>

      <div className="lp-grid-wrap">
        <div className="lp-grid">
          {LEARNING_PATHS.map((path) => (
            <LearningPathCard key={path.slug} path={path} />
          ))}
        </div>
      </div>
    </main>
  );
}
