import type { Metadata } from "next";
import { INTERVIEW_QUESTIONS } from "@/lib/interview-questions";
import { InterviewPrepClient } from "@/components/interview/InterviewPrepClient";

export const metadata: Metadata = {
  title: "EV Interview Prep | EVPulse",
  description: "50 curated EV engineering interview questions across BMS, Cell Chemistry, Thermal, Drivetrain, and EV Systems — with detailed answers.",
};

export default function InterviewPrepPage() {
  return (
    <main className="ip-page">
      <div className="ip-hero">
        <div className="ip-hero-inner">
          <span className="ip-eyebrow">Career Prep</span>
          <h1 className="ip-title">EV Engineering Interview Prep</h1>
          <p className="ip-subtitle">
            {INTERVIEW_QUESTIONS.length} curated questions across 5 roles — with detailed, engineering-grade answers. Filter by role and difficulty.
          </p>
        </div>
      </div>
      <div className="ip-body">
        <InterviewPrepClient questions={INTERVIEW_QUESTIONS} />
      </div>
    </main>
  );
}
