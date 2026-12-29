"use client";

import { ShareWorksheet } from "./ShareWorksheet";
import { useEffect, useState } from "react";

export function NewsletterForm({ compact = false, placement = "home" }: { compact?: boolean; placement?: "home" | "article" | "calculator" | "worksheet" | "quiz" | "standards" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const [restricted, setRestricted] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/newsletter/availability", { signal: controller.signal })
      .then(res => res.ok ? res.json() : null)
      .then(data => { if (!controller.signal.aborted) setRestricted(data?.restricted === true); })
      .catch(() => { /* Leave the normal form available if the check fails. */ });
    return () => controller.abort();
  }, []);

  if (restricted && status !== "success" && status !== "loading") {
    return <div role="status">
      <p>Email signup is temporarily unavailable. You can still follow EVPulse in your RSS reader.</p>
      <a href="/feed.xml" style={{ textDecoration: "underline" }}>Open the free EVPulse feed</a>
    </div>;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter Subscriber",
          email: email.trim(),
          subject: "Newsletter Subscription",
          placement,
          channel: new URLSearchParams(window.location.search).get("utm_source"),
          intent: "subscribe",
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage("You’re subscribed to the EVPulse Weekly Brief.");
        setEmail("");

      } else {
        // Handle duplicate email error specifically
        if (res.status === 409) {
          setStatus("error");
          setMessage(data.error || "This email has already been registered.");
        } else {
          setStatus("error");
          setMessage(data.error || "Something went wrong. Please try again.");
        }
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  if (status === "success") return <div className="ep-success">
    <p role="status">{message}</p>
    {placement !== "quiz" && <><p>Know someone comparing battery losses? Share the free Excel worksheet.</p>
    <ShareWorksheet /></>}
  </div>;

  if (compact) {
    return (
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
          type="email" required autoComplete="email" aria-label="Email address for the weekly EVPulse newsletter"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "loading"}
          style={{
            background: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.25)",
            borderRadius: "8px",
            color: "#fff",
            fontSize: "13px",
            height: "36px",
            padding: "0 12px",
            width: "100%",
          }}
        />
        <button 
          type="submit" 
          disabled={status === "loading"}
          style={{
            background: "#fff",
            border: "none",
            borderRadius: "8px",
            color: "var(--brand-xdark)",
            cursor: "pointer",
            fontFamily: "var(--font-syne), sans-serif",
            fontSize: "12px",
            fontWeight: 700,
            height: "36px",
            letterSpacing: "0.6px",
            padding: "0 16px",
          }}
        >
          {status === "loading" ? "..." : "Subscribe"}
        </button>
        {message && (
          <span role="status" style={{ color: status === "error" ? "var(--red)" : "var(--green)", fontSize: "12px" }}>
            {message}
          </span>
        )}
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="nl-form-stack" style={{display:"flex",flexDirection:"column",gap:"12px"}}>
      <input
        type="email" required autoComplete="email" aria-label="Email address for the weekly EVPulse newsletter"
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={status === "loading"}
      />
      <button 
        type="submit" 
        disabled={status === "loading"}
      >
        {status === "loading" ? "..." : "Subscribe"}
      </button>
      {message && (
        <span role="status" style={{ color: status === "error" ? "var(--red)" : "var(--green)", fontSize: "12px", gridColumn: "1 / -1" }}>
          {message}
        </span>
      )}
    </form>
  );
}
