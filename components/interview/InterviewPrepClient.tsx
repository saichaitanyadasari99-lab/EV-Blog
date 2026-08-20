"use client";

import { useState } from "react";
import type { InterviewQuestion, Role, Difficulty } from "@/lib/interview-questions";

const ALL_ROLES: Role[] = ["BMS Engineer", "Cell Chemist", "Thermal Engineer", "Drivetrain Engineer", "EV Systems"];
const ALL_DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];

const DIFF_LABELS: Record<Difficulty, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

const DIFF_COLORS: Record<Difficulty, string> = {
  easy: "#16a34a",
  medium: "#d97706",
  hard: "#dc2626",
};

interface Props {
  questions: InterviewQuestion[];
}

export function InterviewPrepClient({ questions }: Props) {
  const [activeRoles, setActiveRoles] = useState<Set<Role>>(new Set());
  const [activeDiffs, setActiveDiffs] = useState<Set<Difficulty>>(new Set());
  const [openId, setOpenId] = useState<string | null>(null);

  function toggleRole(role: Role) {
    setActiveRoles((prev) => {
      const next = new Set(prev);
      next.has(role) ? next.delete(role) : next.add(role);
      return next;
    });
  }

  function toggleDiff(diff: Difficulty) {
    setActiveDiffs((prev) => {
      const next = new Set(prev);
      next.has(diff) ? next.delete(diff) : next.add(diff);
      return next;
    });
  }

  const filtered = questions.filter((q) => {
    const roleMatch = activeRoles.size === 0 || activeRoles.has(q.role);
    const diffMatch = activeDiffs.size === 0 || activeDiffs.has(q.difficulty);
    return roleMatch && diffMatch;
  });

  return (
    <div className="ip-client">
      {/* Filters */}
      <div className="ip-filters">
        <div className="ip-filter-group">
          <span className="ip-filter-label">Role</span>
          <div className="ip-filter-chips">
            {ALL_ROLES.map((role) => (
              <button
                key={role}
                className={`ip-chip${activeRoles.has(role) ? " ip-chip-active" : ""}`}
                onClick={() => toggleRole(role)}
              >
                {role}
              </button>
            ))}
          </div>
        </div>
        <div className="ip-filter-group">
          <span className="ip-filter-label">Difficulty</span>
          <div className="ip-filter-chips">
            {ALL_DIFFICULTIES.map((diff) => (
              <button
                key={diff}
                className={`ip-chip${activeDiffs.has(diff) ? " ip-chip-active" : ""}`}
                onClick={() => toggleDiff(diff)}
                style={activeDiffs.has(diff) ? { borderColor: DIFF_COLORS[diff], color: DIFF_COLORS[diff] } : {}}
              >
                {DIFF_LABELS[diff]}
              </button>
            ))}
          </div>
        </div>
        <p className="ip-count">
          Showing <strong>{filtered.length}</strong> of {questions.length} questions
        </p>
      </div>

      {/* Question list */}
      <div className="ip-list">
        {filtered.length === 0 && (
          <p className="ip-empty">No questions match the selected filters.</p>
        )}
        {filtered.map((q) => {
          const isOpen = openId === q.id;
          return (
            <div key={q.id} className={`ip-item${isOpen ? " ip-item-open" : ""}`}>
              <button
                className="ip-question-btn"
                onClick={() => setOpenId(isOpen ? null : q.id)}
                aria-expanded={isOpen}
              >
                <div className="ip-q-meta">
                  <span className="ip-q-role">{q.role}</span>
                  <span
                    className="ip-q-diff"
                    style={{ color: DIFF_COLORS[q.difficulty] }}
                  >
                    {DIFF_LABELS[q.difficulty]}
                  </span>
                </div>
                <span className="ip-q-text">{q.question}</span>
                <span className="ip-q-chevron" aria-hidden="true">
                  {isOpen ? "▲" : "▼"}
                </span>
              </button>
              {isOpen && (
                <div className="ip-answer">
                  <p>{q.answer}</p>
                  {q.tags.length > 0 && (
                    <div className="ip-tags">
                      {q.tags.map((tag) => (
                        <span key={tag} className="ip-tag">{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
