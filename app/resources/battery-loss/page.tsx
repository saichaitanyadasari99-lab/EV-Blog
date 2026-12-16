import { PulseDemo } from "@/components/PulseDemo";
import Link from "next/link";
import type { Metadata } from "next";
import { BriefBox } from "@/components/BriefBox";
import { ShareWorksheet } from "@/components/ShareWorksheet";
const url = "https://www.evpulse.co.in/resources/battery-loss";
const title = "Battery I²R Loss Calculator | RMS Current and Excel Worksheet";
const description = "Compare steady and pulsed current online or download the free Excel worksheet. Calculate RMS current, average resistive power and energy loss in Wh across eight timed segments.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: {title,description,url,type:"article"},
};
export default function BatteryLoss() {
  return <div className="ep-work">
    <Link href="/calculators">← All EV calculators</Link>
    <p className="ep-kicker">Battery engineering · Excel worksheet</p>
    <h1>Same average current. Twice the heat.</h1>
    <p>Two batteries each deliver an average of 125 A for one minute. One runs steadily. The other delivers 250 A for 30 seconds and rests for 30 seconds. Which loses more energy in the same 1 mΩ resistance?</p>
    <div className="ep-pair">
      <div><b>Steady · 125 A</b><strong>15.63 W</strong><span>0.260 Wh over one minute</span></div>
      <div><b>Pulsed · 250 A then 0 A</b><strong>31.25 W</strong><span>0.521 Wh over one minute</span></div>
    </div>
    <a href="/EVPulse-Battery-Loss.xlsx" download className="ep-download">Download Excel worksheet ↓</a>
    <p className="ep-small">Free .xlsx · No macros · No signup required</p>
    <ShareWorksheet />
    <PulseDemo />
    <h2>Why the average current misses half the loss</h2>
    <p>Resistive power is I²R. Doubling the current multiplies the instantaneous loss by four. Running for half the time still leaves twice the energy loss.</p>
    <p>For the pulsed case, square each current before averaging over time. The mean square is (250² × 30 + 0² × 30) / 60 = 31,250 A². Its square root gives an RMS current of 176.78 A. Multiply 31,250 A² by 0.001 Ω to get 31.25 W.</p>
    <h2>Try your own duty cycle</h2>
    <ol>
      <li>Enter the resistance of the path being studied in milliohms.</li>
      <li>Use up to eight rows for current in amperes and duration in seconds. Enter zero seconds to skip a row.</li>
      <li>Compare the RMS and average currents, then check the total energy loss in watt-hours. Negative current reverses the direction of flow but still produces resistive heat.</li>
    </ol>
    <p className="ep-small">This example holds resistance constant. It estimates resistive loss only. Temperature rise, cell chemistry, cooling and safe current limits require separate analysis.</p>
    <p>Explore the <Link href="/calculators/heat-generation">battery heat calculator</Link> or compare conductors in the <Link href="/calculators/bus-bar">busbar calculator</Link>.</p>
    <BriefBox placement="worksheet" />
  </div>;
}