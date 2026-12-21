"use client";
import { useRef, useState } from "react";
import { NewsletterForm } from "@/components/NewsletterForm";

const questions = [
  {topic:"Charging time", q:"A 60 kWh battery goes from 20% to 80%. It stores 72 kW on average. How long does that take?", options:["20 minutes","30 minutes","50 minutes"], correct:1,
    why:"Assume a linear gauge. You add 60 × 0.60 = 36 kWh. Divide by 72 kW to get half an hour. The average power stored in the battery is what matters here."},
  {topic:"Energy cost", q:"You want 18 kWh in the pack. If 90% of grid energy reaches it and electricity costs ₹8 per kWh, what do you pay?", options:["₹160","₹144","₹180"],correct:0,
    why:"The meter records 18 ÷ 0.90 = 20 kWh. At ₹8 per kWh, that costs ₹160 before any fixed fees."},
  {topic:"Resistive heat", q:"A cable carries twice the current for the same amount of time. Its resistance stays fixed. How much heat does it produce?", options:["The same","Twice as much","Four times as much"],correct:2,
    why:"Resistive heating follows I²Rt. Doubling the current multiplies the heat by 2², which is four."},
  {topic:"Range", q:"Your EV has 32 kWh left. You want to keep 5 kWh in reserve. At 150 Wh per km, how far can you drive?", options:["180 km","213 km","240 km"],correct:0,
    why:"You can spend 27 kWh, or 27,000 Wh. Divide by 150 Wh per km for 180 km at that constant consumption."},
  {topic:"Battery monitoring", q:"A current sensor reads 0.5 A too high for six hours. How much extra discharge does the battery monitor count?", options:["0.5 Ah","3 Ah","6 Ah"],correct:1,
    why:"A constant offset accumulates with time. The estimate drifts by 0.5 A × 6 h = 3 Ah if no other correction is applied."}
];

export function Quiz(){
  const [answers,setAnswers]=useState<number[]>([]);
  const [index,setIndex]=useState(0);
  const [copy,setCopy]=useState("");
  const heading=useRef<HTMLHeadingElement>(null);
  const item=questions[index];
  const answered=answers.length>index;
  const score=answers.reduce((n,a,i)=>n+Number(a===questions[i].correct),0);
  const invite="I scored "+score+"/5 on the EVPulse battery and charging quiz. "+(score===5?"Can you match it?":"Can you beat my score?");
  const link=(source:string)=>"https://www.evpulse.co.in/ev-quiz?utm_source="+source+"&utm_medium=referral&utm_campaign=ev_quiz_01";
  const message=invite+" "+link("reader");
  function move(i:number){
    if(i===0){setAnswers([]);setCopy("")}
    setIndex(i);
    requestAnimationFrame(()=>heading.current?.focus());
  }
  return <>
    <section className="evq-box" aria-label="EV engineering challenge">
      {item ? <>
        <div className="evq-step"><span>{item.topic}</span><span>{index+1} / {questions.length}</span></div>
        <div className="evq-track" aria-hidden="true">{questions.map((x,i)=><span key={x.topic} className={i<=index?"on":""}/>)}</div>
        <h2 ref={heading} tabIndex={-1}>{item.q}</h2>
        {item.options.map((option,i)=><button type="button" className={"evq-choice "+(answered?(i===item.correct?"yes":i===answers[index]?"no":""):"")} key={item.topic+option} disabled={answered} onClick={()=>setAnswers(prev=>prev.length===index?[...prev,i]:prev)}>
          <span>{String.fromCharCode(65+i)}</span>{option}
          {answered&&i===item.correct&&<b>Correct</b>}
        </button>)}
        <div aria-live="polite">{answered&&<div className="evq-explain"><strong>{answers[index]===item.correct?"Exactly right.":"Answer: "+item.options[item.correct]+"."}</strong> {item.why}</div>}</div>
        {answered&&<button type="button" className="evq-action" onClick={()=>move(index+1)}>{index===questions.length-1?"See my score":"Next question"}</button>}
      </> : <>
        <div className="evq-label">Your result</div>
        <h2 ref={heading} tabIndex={-1} className="evq-score">{score} / 5</h2>
        <p>{score===5?"Perfect score. Who else can get all five?":"Challenge a friend, then compare where you lost points."}</p>
        <div className="evq-row">
          <a className="evq-action" href={"https://wa.me/?text="+encodeURIComponent(invite+" "+link("whatsapp"))} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
          <button type="button" className="evq-action alt" onClick={async()=>{try{await navigator.clipboard.writeText(message);setCopy("copied")}catch{setCopy("manual")}}}>Copy challenge</button>
        </div>
        <div role="status">{copy==="copied"?"Challenge copied.":copy==="manual"?<textarea readOnly aria-label="Copy the challenge" value={message} onFocus={e=>e.target.select()}/>:null}</div>
        <div className="evq-signup ep-brief">
          <div><strong className="ep-kicker">Free newsletter</strong>
          <h2>Get one worked EV problem each week</h2>
          <p>Try the <a href="/evpulse-bms-current-lab.xlsx" download style={{ textDecoration: "underline" }}>free Excel lab on sensor drift</a>. Change the current sensor offset and see how the battery gauge drifts. No email needed for the file.</p>
          <p>Subscribe to the EVPulse Weekly Brief for more worked examples and tools.</p></div>
          <NewsletterForm placement="quiz"/>
        </div>
        <details><summary>Review all five solutions</summary>
        {questions.map((x,i)=><div key={x.topic} className="evq-explain"><strong>{i+1}. {x.topic} · {answers[i]===x.correct?"Correct":"Missed"}</strong><p>{x.q}</p><b>{x.options[x.correct]}</b> — {x.why}</div>)}
        </details>
        <button type="button" className="evq-action alt" onClick={()=>move(0)}>Try again</button>
      </>}
    </section>
  </>;
}
