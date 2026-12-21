import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BMS current sensor drift | CSV dataset and printable exercise",
  description: "Download a synthetic EV battery current dataset with 60 intervals. Calculate state of charge in Excel, spot a sensor offset and check the worked answer.",
  alternates: { canonical: "https://www.evpulse.co.in/resources/bms-team-challenge" },
};

const quiz = "https://www.evpulse.co.in/ev-quiz?utm_source=student_team&utm_medium=referral&utm_campaign=ev_quiz_01";
// Static QR for the same public quiz URL, including a four-module quiet zone.
const qr = "M4 4h7v1h-7zM12 4h1v1h-1zM14 4h1v1h-1zM19 4h1v1h-1zM22 4h1v1h-1zM24 4h1v1h-1zM26 4h1v1h-1zM30 4h1v1h-1zM33 4h2v1h-2zM38 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM15 5h1v1h-1zM17 5h5v1h-5zM23 5h4v1h-4zM28 5h1v1h-1zM32 5h2v1h-2zM35 5h1v1h-1zM38 5h1v1h-1zM44 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h2v1h-2zM21 6h5v1h-5zM27 6h1v1h-1zM29 6h3v1h-3zM36 6h1v1h-1zM38 6h1v1h-1zM40 6h3v1h-3zM44 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM13 7h1v1h-1zM17 7h3v1h-3zM23 7h4v1h-4zM29 7h1v1h-1zM33 7h1v1h-1zM35 7h1v1h-1zM38 7h1v1h-1zM40 7h3v1h-3zM44 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h1v1h-1zM15 8h2v1h-2zM18 8h1v1h-1zM22 8h2v1h-2zM25 8h2v1h-2zM32 8h4v1h-4zM38 8h1v1h-1zM40 8h3v1h-3zM44 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM13 9h1v1h-1zM16 9h2v1h-2zM20 9h3v1h-3zM24 9h1v1h-1zM27 9h1v1h-1zM29 9h2v1h-2zM36 9h1v1h-1zM38 9h1v1h-1zM44 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM32 10h1v1h-1zM34 10h1v1h-1zM36 10h1v1h-1zM38 10h7v1h-7zM15 11h2v1h-2zM18 11h2v1h-2zM23 11h1v1h-1zM26 11h1v1h-1zM29 11h4v1h-4zM35 11h1v1h-1zM4 12h1v1h-1zM7 12h6v1h-6zM14 12h2v1h-2zM17 12h1v1h-1zM20 12h2v1h-2zM23 12h1v1h-1zM26 12h3v1h-3zM30 12h1v1h-1zM33 12h1v1h-1zM35 12h3v1h-3zM40 12h1v1h-1zM42 12h3v1h-3zM5 13h5v1h-5zM17 13h7v1h-7zM26 13h2v1h-2zM31 13h1v1h-1zM35 13h1v1h-1zM37 13h1v1h-1zM39 13h2v1h-2zM43 13h2v1h-2zM4 14h2v1h-2zM8 14h3v1h-3zM13 14h1v1h-1zM15 14h2v1h-2zM18 14h3v1h-3zM24 14h1v1h-1zM27 14h1v1h-1zM31 14h3v1h-3zM38 14h2v1h-2zM42 14h1v1h-1zM5 15h1v1h-1zM9 15h1v1h-1zM11 15h4v1h-4zM16 15h1v1h-1zM21 15h4v1h-4zM28 15h1v1h-1zM30 15h1v1h-1zM33 15h6v1h-6zM40 15h2v1h-2zM43 15h2v1h-2zM4 16h4v1h-4zM10 16h3v1h-3zM15 16h1v1h-1zM17 16h2v1h-2zM27 16h1v1h-1zM31 16h1v1h-1zM36 16h1v1h-1zM38 16h2v1h-2zM5 17h2v1h-2zM11 17h1v1h-1zM13 17h1v1h-1zM17 17h3v1h-3zM23 17h2v1h-2zM26 17h1v1h-1zM32 17h3v1h-3zM37 17h4v1h-4zM42 17h1v1h-1zM44 17h1v1h-1zM7 18h2v1h-2zM10 18h2v1h-2zM15 18h1v1h-1zM17 18h1v1h-1zM21 18h1v1h-1zM23 18h3v1h-3zM28 18h5v1h-5zM35 18h8v1h-8zM44 18h1v1h-1zM6 19h3v1h-3zM12 19h1v1h-1zM18 19h1v1h-1zM22 19h1v1h-1zM24 19h1v1h-1zM27 19h2v1h-2zM31 19h1v1h-1zM36 19h2v1h-2zM39 19h2v1h-2zM42 19h1v1h-1zM44 19h1v1h-1zM5 20h1v1h-1zM8 20h1v1h-1zM10 20h2v1h-2zM14 20h2v1h-2zM17 20h1v1h-1zM20 20h1v1h-1zM24 20h1v1h-1zM26 20h1v1h-1zM28 20h5v1h-5zM35 20h1v1h-1zM37 20h1v1h-1zM6 21h1v1h-1zM8 21h2v1h-2zM12 21h1v1h-1zM15 21h1v1h-1zM21 21h1v1h-1zM23 21h2v1h-2zM30 21h2v1h-2zM34 21h1v1h-1zM36 21h2v1h-2zM40 21h2v1h-2zM43 21h1v1h-1zM7 22h1v1h-1zM9 22h2v1h-2zM15 22h3v1h-3zM20 22h4v1h-4zM25 22h3v1h-3zM29 22h3v1h-3zM35 22h1v1h-1zM37 22h1v1h-1zM39 22h2v1h-2zM42 22h1v1h-1zM44 22h1v1h-1zM4 23h3v1h-3zM9 23h1v1h-1zM13 23h2v1h-2zM16 23h2v1h-2zM19 23h1v1h-1zM23 23h2v1h-2zM29 23h1v1h-1zM34 23h2v1h-2zM37 23h1v1h-1zM40 23h1v1h-1zM42 23h2v1h-2zM4 24h1v1h-1zM8 24h1v1h-1zM10 24h1v1h-1zM12 24h2v1h-2zM15 24h2v1h-2zM18 24h1v1h-1zM22 24h2v1h-2zM26 24h1v1h-1zM30 24h1v1h-1zM32 24h3v1h-3zM36 24h1v1h-1zM38 24h1v1h-1zM41 24h2v1h-2zM44 24h1v1h-1zM6 25h4v1h-4zM11 25h3v1h-3zM15 25h2v1h-2zM18 25h1v1h-1zM21 25h1v1h-1zM23 25h1v1h-1zM25 25h1v1h-1zM27 25h2v1h-2zM31 25h1v1h-1zM35 25h1v1h-1zM37 25h1v1h-1zM39 25h3v1h-3zM6 26h2v1h-2zM10 26h2v1h-2zM13 26h1v1h-1zM15 26h1v1h-1zM18 26h3v1h-3zM24 26h1v1h-1zM26 26h2v1h-2zM30 26h3v1h-3zM40 26h2v1h-2zM6 27h1v1h-1zM8 27h1v1h-1zM14 27h5v1h-5zM21 27h2v1h-2zM24 27h1v1h-1zM26 27h2v1h-2zM31 27h3v1h-3zM35 27h7v1h-7zM43 27h2v1h-2zM6 28h1v1h-1zM8 28h1v1h-1zM10 28h2v1h-2zM13 28h1v1h-1zM15 28h1v1h-1zM17 28h1v1h-1zM19 28h1v1h-1zM22 28h3v1h-3zM27 28h1v1h-1zM31 28h2v1h-2zM36 28h1v1h-1zM38 28h2v1h-2zM41 28h1v1h-1zM44 28h1v1h-1zM4 29h4v1h-4zM9 29h1v1h-1zM12 29h2v1h-2zM17 29h2v1h-2zM22 29h1v1h-1zM24 29h1v1h-1zM27 29h1v1h-1zM29 29h1v1h-1zM31 29h3v1h-3zM36 29h3v1h-3zM40 29h1v1h-1zM42 29h1v1h-1zM44 29h1v1h-1zM4 30h1v1h-1zM6 30h1v1h-1zM8 30h1v1h-1zM10 30h2v1h-2zM13 30h2v1h-2zM17 30h1v1h-1zM19 30h1v1h-1zM23 30h3v1h-3zM28 30h1v1h-1zM31 30h2v1h-2zM35 30h7v1h-7zM44 30h1v1h-1zM4 31h1v1h-1zM7 31h3v1h-3zM12 31h1v1h-1zM14 31h2v1h-2zM17 31h1v1h-1zM19 31h1v1h-1zM22 31h2v1h-2zM26 31h1v1h-1zM30 31h2v1h-2zM35 31h1v1h-1zM38 31h2v1h-2zM41 31h2v1h-2zM44 31h1v1h-1zM9 32h2v1h-2zM14 32h2v1h-2zM17 32h1v1h-1zM21 32h1v1h-1zM23 32h2v1h-2zM26 32h1v1h-1zM29 32h1v1h-1zM32 32h2v1h-2zM35 32h2v1h-2zM41 32h1v1h-1zM4 33h1v1h-1zM7 33h1v1h-1zM9 33h1v1h-1zM12 33h1v1h-1zM20 33h2v1h-2zM24 33h1v1h-1zM29 33h1v1h-1zM31 33h1v1h-1zM33 33h1v1h-1zM35 33h2v1h-2zM40 33h4v1h-4zM4 34h4v1h-4zM9 34h3v1h-3zM14 34h1v1h-1zM17 34h3v1h-3zM21 34h1v1h-1zM24 34h1v1h-1zM26 34h2v1h-2zM29 34h1v1h-1zM31 34h1v1h-1zM33 34h1v1h-1zM35 34h1v1h-1zM37 34h1v1h-1zM40 34h1v1h-1zM42 34h1v1h-1zM44 34h1v1h-1zM4 35h6v1h-6zM11 35h9v1h-9zM28 35h2v1h-2zM32 35h1v1h-1zM35 35h2v1h-2zM38 35h1v1h-1zM40 35h1v1h-1zM42 35h3v1h-3zM4 36h4v1h-4zM10 36h1v1h-1zM14 36h4v1h-4zM21 36h1v1h-1zM27 36h2v1h-2zM30 36h4v1h-4zM35 36h6v1h-6zM42 36h1v1h-1zM12 37h1v1h-1zM16 37h3v1h-3zM21 37h1v1h-1zM23 37h1v1h-1zM27 37h1v1h-1zM31 37h1v1h-1zM33 37h2v1h-2zM36 37h1v1h-1zM40 37h1v1h-1zM42 37h1v1h-1zM4 38h7v1h-7zM12 38h4v1h-4zM18 38h1v1h-1zM24 38h2v1h-2zM27 38h2v1h-2zM31 38h1v1h-1zM33 38h1v1h-1zM35 38h2v1h-2zM38 38h1v1h-1zM40 38h3v1h-3zM4 39h1v1h-1zM10 39h1v1h-1zM12 39h2v1h-2zM22 39h2v1h-2zM28 39h1v1h-1zM30 39h1v1h-1zM33 39h1v1h-1zM35 39h2v1h-2zM40 39h2v1h-2zM43 39h1v1h-1zM4 40h1v1h-1zM6 40h3v1h-3zM10 40h1v1h-1zM12 40h1v1h-1zM14 40h3v1h-3zM18 40h1v1h-1zM20 40h2v1h-2zM23 40h6v1h-6zM31 40h1v1h-1zM35 40h7v1h-7zM4 41h1v1h-1zM6 41h3v1h-3zM10 41h1v1h-1zM12 41h8v1h-8zM21 41h2v1h-2zM27 41h1v1h-1zM29 41h4v1h-4zM34 41h3v1h-3zM39 41h1v1h-1zM41 41h2v1h-2zM44 41h1v1h-1zM4 42h1v1h-1zM6 42h3v1h-3zM10 42h1v1h-1zM13 42h1v1h-1zM16 42h1v1h-1zM20 42h1v1h-1zM22 42h3v1h-3zM26 42h1v1h-1zM29 42h3v1h-3zM33 42h1v1h-1zM37 42h1v1h-1zM39 42h2v1h-2zM42 42h1v1h-1zM44 42h1v1h-1zM4 43h1v1h-1zM10 43h1v1h-1zM15 43h4v1h-4zM20 43h2v1h-2zM27 43h2v1h-2zM31 43h1v1h-1zM35 43h1v1h-1zM40 43h3v1h-3zM44 43h1v1h-1zM4 44h7v1h-7zM12 44h1v1h-1zM14 44h1v1h-1zM18 44h5v1h-5zM24 44h1v1h-1zM26 44h4v1h-4zM34 44h1v1h-1zM36 44h3v1h-3zM40 44h1v1h-1z";

const dataset = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "EV battery current sensor offset dataset for coulomb counting",
  description: "Synthetic two-hour log for a 50 Ah battery starting at 80% state of charge. The 60 intervals contain reference and BMS currents during driving, rest and charging. Unequal interval lengths let students test time weighting and sensor bias.",
  url: "https://www.evpulse.co.in/resources/bms-team-challenge",
  creator: { "@type": "Organization", name: "EVPulse", url: "https://www.evpulse.co.in/" },
  datePublished: "2026-12-20",
  version: "1",
  isAccessibleForFree: true,
  variableMeasured: ["Interval start (s)", "Interval duration (s)", "Phase", "Meter current (A)", "BMS current (A)"],
  distribution: [
    {
      "@type": "DataDownload",
      encodingFormat: "text/csv",
      contentUrl: "https://www.evpulse.co.in/evpulse-bms-current-offset-v1.csv",
    },
    {
      "@type": "DataDownload",
      encodingFormat: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      contentUrl: "https://www.evpulse.co.in/evpulse-bms-current-lab.xlsx",
    },
  ],
};

export default function TeamChallenge() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dataset) }} />
    <style>{`.bms-lab{max-width:780px;margin:2rem auto;padding:clamp(18px,4vw,42px);background:white;color:#152737;border:1px solid #c8d5d8;border-radius:16px;font:17px/1.5 system-ui,sans-serif}
.bms-lab .lab-label{font:bold 13px/1.45 monospace;text-transform:uppercase;letter-spacing:.08em;color:#006954}
.bms-lab h1{font:bold clamp(28px,5vw,42px)/1.1 system-ui,sans-serif;letter-spacing:-.035em;margin:16px 0;color:inherit}
.bms-lab p{margin:12px 0;color:inherit;line-height:1.5}
.bms-lab a{color:#005a51;text-decoration:underline;text-underline-offset:3px}
.bms-lab table{width:100%;margin:20px 0;border-collapse:collapse;font-size:clamp(13px,2.6vw,17px);font-variant-numeric:tabular-nums}
.bms-lab th,.bms-lab td{padding:9px 5px;border-bottom:1px solid #adbec2;text-align:right;color:#152737}
.bms-lab th:first-child,.bms-lab td:first-child{text-align:left}
.bms-lab th{background:#edf7f4}
.bms-lab details{margin-top:22px;padding:14px;border:1px solid #709c94;border-radius:8px}
.bms-lab summary{cursor:pointer;font-weight:bold;color:#005a51}
.bms-lab .lab-pair{display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin-top:20px;border-top:2px solid #163e48;padding-top:14px}
.bms-lab .lab-pair div{flex:1 1 210px}
.bms-lab svg{display:block;width:147px;height:147px}
.bms-lab small{display:block;font-size:13px}
.bms-lab .data-lab{margin-top:26px;padding-top:20px;border-top:2px solid #163e48;overflow-wrap:anywhere}
.bms-lab .data-lab h2{margin:8px 0;font:bold 24px/1.2 system-ui,sans-serif;color:inherit}
.bms-lab .data-lab code{white-space:normal;color:inherit;background:#edf7f4;font-size:.9em}
.bms-lab .data-lab .download{display:inline-block;background:#005a51;color:white;padding:10px 16px;border-radius:8px;font-weight:600}
@media print{
@page{margin:13mm}
body:has(.bms-lab)>:not(main),main:has(.bms-lab)>:not(.bms-lab),.bms-lab details,.bms-lab .screen-hint{display:none!important}
body:has(.bms-lab),main:has(.bms-lab),.bms-lab{margin:0!important;padding:0!important;background:white!important;border:none!important;min-height:0!important}
.bms-lab{font-size:12pt;max-width:none}
.bms-lab h1{font-size:24pt}
.bms-lab .lab-pair{break-inside:avoid}
}`}</style>
    <article className="bms-lab">
      <div className="lab-label">EVPulse / Student team lab · 5 minutes</div>
      <h1>Why did the battery gauge lose two extra points?</h1>
      <p>A student EV team starts a test at 80% state of charge on a 50 Ah pack. An independent meter measures the actual current. The battery management system (BMS) logs a different value.</p>
      <a className="screen-hint" href="#dataset">Jump to the 60-row CSV and Excel exercise ↓</a>
      <table aria-label="Simulated current log">
        <thead><tr><th scope="col">Phase</th><th scope="col">Time</th><th scope="col">Meter</th><th scope="col">BMS</th></tr></thead>
        <tbody>
          <tr><td>Drive</td><td>30 min</td><td>20 A</td><td>20.5 A</td></tr>
          <tr><td>Rest</td><td>60 min</td><td>0 A</td><td>0.5 A</td></tr>
          <tr><td>Charge</td><td>30 min</td><td>−4 A</td><td>−3.5 A</td></tr>
        </tbody>
      </table>
      <p><strong>Work in pairs.</strong> One person takes each current column. Multiply each current by hours, add the signed amp-hours, then subtract that total from the starting 40 Ah. What percentage does each person get? Which row makes the fault easiest to spot?</p>
      <small>Simulated data. Positive current means discharge. Assume constant capacity, perfect charge efficiency and no automatic gauge corrections.</small>
      <p><strong>Meter ______ %  BMS ______ %</strong></p>
      <details>
        <summary>Facilitator answer and tie-breaker</summary>
        <p>The meter counts 10 + 0 − 2 = 8 Ah discharged. That leaves 32 Ah, or <strong>64%</strong>. The BMS counts 10.25 + 0.50 − 1.75 = 9 Ah. It reports 31 Ah, or <strong>62%</strong>.</p>
        <p>At rest the meter reads zero but the BMS still reports 0.5 A. That same positive offset persists through charging. Over two hours the gauge counts 1 Ah of phantom discharge, equal to two percentage points on this pack.</p>
        <p><strong>Tie-breaker.</strong> Double only the rest time. What changes? The meter still gives 64%. The extra hour adds 0.5 Ah of error and the gauge now reads 61%.</p>
        <small>Further reading on <a href="https://liionbms.com/php/wp_soc_estimate.php">coulomb counting and drift</a> and <a href="https://www.analog.com/media/en/technical-documentation/user-guides/max17320-battery-pack-implementation-guide.pdf#page=12">current offset calibration</a>.</small>
      </details>
      <div className="lab-pair">
        <a href={quiz} aria-label="Open the five-question EV quiz"><svg viewBox="0 0 49 49" shapeRendering="crispEdges" aria-hidden="true"><rect width="49" height="49" fill="white"/><path fill="black" d={qr}/></svg></a>
        <div><strong>Ready for the next round?</strong><p>Scan or <a href={quiz}>take the five-question EV quiz</a>. Compare scores and check the worked solutions. No signup required.</p><small>www.evpulse.co.in/ev-quiz</small></div>
      </div>
      <small className="screen-hint">For a class or team meeting, print this page or save it as a PDF. The answer stays off the handout.</small>
      <section className="data-lab screen-hint" id="dataset" aria-labelledby="dataset-title" style={{ scrollMarginTop: "6rem" }}>
        <div className="lab-label">EVPulse data lab · 20 December 2026 · v1</div>
        <h2 id="dataset-title">{dataset.name}</h2>
        <p>Two teammates use the same meter log. One calculates 46.4% remaining and the other gets 64%. Can you find the spreadsheet mistake?</p>
        <p><a className="download" href="/evpulse-bms-current-lab.xlsx" download>Download the Excel team lab</a></p>
        <p>Open the Team lab tab and change the amber offset cell from +0.5 A to zero. Pass the file to a teammate and ask them to reverse the error. The workbook includes a quiz link and a QR code for printed copies.</p>
        <a className="download" href="/evpulse-bms-current-offset-v1.csv" download>Download free CSV · 60 rows</a>
        <p>This synthetic log expands the three phases above. It contains no vehicle measurements. Each row gives the start and duration in seconds, the phase and two interval-average currents in amps. Discharge is positive. Charging is negative.</p>
        <p>The log records driving every 60 seconds, rest every 600 seconds and charging every 75 seconds. Check that column B totals 7,200 seconds. Keep the starting charge at 40 Ah and the capacity at 50 Ah.</p>
        <details>
          <summary>Check the Excel formulas and find the mistake</summary>
          <p>With headers in row 1, calculate net discharge in Ah from the meter using <code>=SUMPRODUCT(B2:B61,D2:D61)/3600</code>. Swap D for E to run the same check on the BMS.</p>
          <p>The meter gives 8 Ah and the BMS gives 9 Ah. If the meter result is in F2, format <code>=(40-F2)/50</code> as a percentage to see 64%. The BMS result gives 62%.</p>
          <p>A simple average gives every row equal weight. The six rest rows cover half the test but only a tenth of the rows. Multiplying the unweighted meter average of 8.4 A by two hours gives 16.8 Ah and the incorrect 46.4%.</p>
          <p>To isolate the sensor error, subtract 0.5 A from every BMS reading, including the negative readings. The corrected log should now agree with the meter throughout.</p>
          <small>Method reference · <a href="https://www.mdpi.com/1996-1073/14/14/4074">Movassagh et al. on coulomb counting errors</a>. EVPulse generated the example independently.</small>
        </details>
        <p>Finished the log? <a href={quiz}>Test your team on five EV questions</a>.</p>
      </section>
    </article>
  </>;
}
