"use client";

import { useState } from "react";

const quizUrl = "https://www.evpulse.co.in/ev-quiz?utm_source=reader&utm_medium=referral&utm_campaign=ev_quiz_01";
const question = "A battery stores 36 kWh at an average of 72 kW. Does it take 20, 30 or 50 minutes?";
const invitation = question + " Try all five EVPulse questions and compare scores. No signup needed.";
const message = invitation + "\n" + quizUrl;

export function QuizInvite() {
  const [status, setStatus] = useState("idle");

  async function copyInvite() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  async function shareInvite() {
    setStatus("idle");
    if (!navigator.share) {
      setStatus("manual");
      return;
    }
    try {
      await navigator.share({ title: "EVPulse quiz", text: invitation, url: quizUrl });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setStatus("manual");
    }
  }

  return (
    <details style={{ margin: "-12px 0 22px", fontSize: 15, lineHeight: 1.5, color: "var(--text)" }}>
      <summary style={{ cursor: "pointer", fontWeight: 600 }}>Challenge a friend or study group</summary>
      <p style={{ margin: "10px 0 2px" }}>{invitation}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0 20px" }}>
        <button className="ep-copy" type="button" onClick={shareInvite}>Share question and quiz</button>
        <button className="ep-copy" type="button" onClick={copyInvite}>Copy invitation</button>
      </div>
      <div role="status">{status === "copied" ? "Invitation copied." : status === "manual" ? "Select and copy the invitation below." : ""}</div>
      {status === "manual" && <textarea readOnly rows={6} aria-label="Quiz invitation" value={message}
        style={{ width: "100%", fontSize: 16, padding: 8, color: "var(--text)", background: "var(--bg)" }}
        onFocus={event => event.currentTarget.select()} />}
      <a href="/resources/bms-team-challenge" style={{ textDecoration: "underline" }}>Print the battery gauge exercise for your team</a>
    </details>
  );
}
