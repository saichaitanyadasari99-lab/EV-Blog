"use client";
import { useState } from "react";

export function ShareWorksheet() {
  const [status,setStatus] = useState("idle");
  const url = "https://www.evpulse.co.in/resources/battery-loss?utm_source=reader&utm_medium=referral&utm_campaign=duty_cycle";
  return <div style={{marginTop:12}}>
    <button type="button" className="ep-copy" onClick={async () => {
      try { await navigator.clipboard.writeText(url); setStatus("copied"); }
      catch { setStatus("manual"); }
    }}>Copy worksheet link</button>
    <span role="status">{status === "copied" ? " Link copied" : ""}</span>
    {status === "manual" && <input style={{width:"100%",padding:8,color:"var(--text)",background:"var(--bg)"}} aria-label="Select and copy worksheet link" readOnly value={url} onFocus={e=>e.currentTarget.select()} />}
  </div>;
}
