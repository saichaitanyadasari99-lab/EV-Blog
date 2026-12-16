"use client";
import { useState } from "react";

export function PulseDemo() {
  const [on,setOn] = useState(30);
  const steady = 125;
  const peak = steady * 60 / on;
  const rms = peak * Math.sqrt(on/60);
  const watts = peak * peak * (on/60) * 0.001;
  return <section aria-labelledby="pulse-title" style={{marginTop:32,padding:"4px clamp(16px,4vw,28px) 20px",borderRadius:16,border:"1px solid var(--border)",background:"var(--surface)"}}>
    <h2 id="pulse-title">Try a different pulse length</h2>
    <p>Keep the average at 125 A and the resistance at 1 mΩ. Drag the slider to change how long current flows each minute.</p>
    <label htmlFor="pulse-seconds"><strong>{on} seconds on</strong> · {60-on} seconds off</label>
    <input id="pulse-seconds" type="range" min="15" max="60" step="1" value={on}
      onChange={event=>setOn(Number(event.currentTarget.value))}
      aria-valuetext={on+" seconds on, "+(60-on)+" seconds off"}
      style={{display:"block",width:"100%",height:40,accentColor:"#087888",cursor:"pointer"}}/>
    <div aria-live="polite" aria-atomic="true">
      <p>{peak.toFixed(1)} A during the pulse · {rms.toFixed(1)} A RMS</p>
      <div aria-hidden="true" style={{height:12,borderRadius:6,background:"var(--border)",overflow:"hidden"}}>
        <div style={{height:"100%",background:"#078091",width:(15/on*100)+"%"}}/>
      </div>
      <p><strong>{watts.toFixed(2)} W</strong> average loss · {(watts/60).toFixed(3)} Wh in one minute · {(60/on).toFixed(2)}× the steady loss</p>
    </div>
    <button type="button" className="ep-copy" onClick={()=>setOn(30)}>Reset to 30 seconds</button>
    <p className="ep-small">Illustrative calculation only. These currents are examples, not operating limits.</p>
  </section>;
}
