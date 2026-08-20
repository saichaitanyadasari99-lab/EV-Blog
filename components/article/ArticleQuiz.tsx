"use client";

import { useState } from "react";

type QuizItem = {
  question: string;
  answers: string[];
  correct: number;
  explanation: string;
};

interface Props {
  quiz?: QuizItem[] | null;
}

export function ArticleQuiz({ quiz }: Props) {
  const [selected, setSelected] = useState<(number | null)[]>(() =>
    quiz ? quiz.map(() => null) : []
  );
  const [submitted, setSubmitted] = useState(false);

  if (!quiz || quiz.length === 0) return null;

  const score = submitted
    ? quiz.reduce((acc, q, i) => acc + (selected[i] === q.correct ? 1 : 0), 0)
    : 0;

  function handleSelect(qIdx: number, aIdx: number) {
    if (submitted) return;
    setSelected((prev) => {
      const next = [...prev];
      next[qIdx] = aIdx;
      return next;
    });
  }

  function handleSubmit() {
    if (selected.some((s) => s === null)) return;
    setSubmitted(true);
  }

  function handleRetry() {
    setSelected(quiz!.map(() => null));
    setSubmitted(false);
  }

  return (
    <section className="article-quiz" aria-labelledby="quiz-heading">
      <div className="quiz-header">
        <span className="quiz-eyebrow">Knowledge Check</span>
        <h2 id="quiz-heading" className="quiz-title">
          Test Your Understanding
        </h2>
        <p className="quiz-subtitle">
          {quiz.length} question{quiz.length !== 1 ? "s" : ""} · Select one answer per question
        </p>
      </div>

      <div className="quiz-questions">
        {quiz.map((q, qIdx) => {
          const sel = selected[qIdx];
          const isCorrect = submitted && sel === q.correct;
          const isWrong = submitted && sel !== null && sel !== q.correct;

          return (
            <div
              key={qIdx}
              className={`quiz-question-block${submitted ? (isCorrect ? " q-correct" : " q-wrong") : ""}`}
            >
              <p className="quiz-q-number">Q{qIdx + 1}</p>
              <p className="quiz-q-text">{q.question}</p>

              <div className="quiz-answers">
                {q.answers.map((answer, aIdx) => {
                  let stateClass = "";
                  if (submitted) {
                    if (aIdx === q.correct) stateClass = "ans-correct";
                    else if (aIdx === sel) stateClass = "ans-wrong";
                  } else if (sel === aIdx) {
                    stateClass = "ans-selected";
                  }

                  return (
                    <button
                      key={aIdx}
                      className={`quiz-answer-btn ${stateClass}`}
                      onClick={() => handleSelect(qIdx, aIdx)}
                      disabled={submitted}
                      aria-pressed={sel === aIdx}
                    >
                      <span className="ans-letter">{String.fromCharCode(65 + aIdx)}</span>
                      <span className="ans-text">{answer}</span>
                      {submitted && aIdx === q.correct && (
                        <span className="ans-icon" aria-hidden="true">✓</span>
                      )}
                      {submitted && aIdx === sel && sel !== q.correct && (
                        <span className="ans-icon" aria-hidden="true">✗</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className={`quiz-explanation ${isCorrect ? "exp-correct" : "exp-wrong"}`}>
                  <strong>{isCorrect ? "Correct!" : `Incorrect — the answer is ${String.fromCharCode(65 + q.correct)}`}</strong>
                  {" "}{q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted ? (
        <button
          className="quiz-submit-btn"
          onClick={handleSubmit}
          disabled={selected.some((s) => s === null)}
        >
          Submit Answers
        </button>
      ) : (
        <div className="quiz-result">
          <div className="quiz-score-badge">
            <span className="score-num">{score}</span>
            <span className="score-denom">/ {quiz.length}</span>
          </div>
          <p className="quiz-score-label">
            {score === quiz.length
              ? "Perfect score!"
              : score >= Math.ceil(quiz.length * 0.7)
              ? "Good work — review the explanations above."
              : "Keep studying — read the explanations carefully."}
          </p>
          <button className="quiz-retry-btn" onClick={handleRetry}>
            Try Again
          </button>
        </div>
      )}
    </section>
  );
}
