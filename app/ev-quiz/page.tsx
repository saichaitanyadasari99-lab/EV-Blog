import type { Metadata } from "next";
import { Quiz } from "./Quiz";
import "./quiz.css";

const url = "https://www.evpulse.co.in/ev-quiz";
const title = "EV battery and charging quiz | 5 engineering questions";
const description = "Can you score 5/5? Test your EV charging, range and battery maths with five quick multiple-choice questions and worked answers. No signup required.";
export const metadata: Metadata = {
  title, description, alternates: {canonical: url},
  openGraph: {type:"website",siteName:"EVPulse",title,description,url,images:[{url:url+"/card",width:1200,height:630,alt:"The EVPulse 5-question EV challenge"}]},
  twitter: {card:"summary_large_image",title,description,images:[url+"/card"]}
};

export default function EVQuiz() {
  return <div className="evq">
    <div className="evq-label">EVPulse challenge · Round 01</div>
    <h1>EV battery and charging quiz</h1>
    <p>Five questions. Two minutes. Get your score and the maths behind every answer, with no signup required.</p>
    <Quiz />
    <section className="evq-more">
      <h2>Practise the calculations</h2>
      <p>Each question uses a simplified example. Real charging power varies with the vehicle, temperature and battery level. The example uses an illustrative electricity price in rupees.</p>
      <ul>
        <li><a href="/ev-charging-curve-cards.html">Teaching a group? Print four EV charging curve cards</a></li>
        <li><a href="/calculators/charging-time">Estimate charging time</a></li>
        <li><a href="/resources/battery-loss">Compare heat loss at different currents</a></li>
        <li><a href="/blog/ev-battery-percentage-wrong-coulomb-counting-explained-beginners">Why the battery percentage can drift</a></li>
        <li><a href="https://afdc.energy.gov/fuels/electricity-stations">Charging basics from the US Department of Energy</a></li>
      </ul>
    </section>
  </div>;
}
