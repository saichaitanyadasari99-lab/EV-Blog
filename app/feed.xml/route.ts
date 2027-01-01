import { publishedArchive } from "@/lib/posts";
import { getPublicSupabaseClient } from "@/lib/supabase/public";

export const dynamic = "force-dynamic";
const base = "https://www.evpulse.co.in";
const xml = (s: string) => s.replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, "")
  .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

export async function GET() {
  const { data: live, error } = await getPublicSupabaseClient().from("posts")
    .select("slug,title,excerpt,created_at").eq("published",true)
    .order("created_at",{ascending:false}).order("slug").limit(25).returns<Array<{slug:string;title:string;excerpt:string|null;created_at:string}>>();
  const data = error ? publishedArchive().slice(0, 25) : live;
  if (!data?.length) return new Response("Feed temporarily unavailable", {status:503,headers:{"Retry-After":"300"}});
  const items = data.map(post => {
    const url = base + "/blog/" + encodeURIComponent(post.slug);
    const date = new Date(post.created_at);
    const summary = String(post.excerpt ?? "").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();
    return "<item><title>"+xml(post.title)+"</title><link>"+xml(url+"?utm_source=rss&utm_medium=feed")+
      "</link><guid isPermaLink=\"true\">"+xml(url)+"</guid>"+
      (Number.isFinite(date.getTime()) ? "<pubDate>"+date.toUTCString()+"</pubDate>" : "")+
      "<description>"+xml(summary)+"</description></item>";
  });
  const chartUrl = base + "/ev-home-charging-cost-india-100-km.png";
  const sheet = base + "/ev-battery-equivalent-full-cycles-worksheet.pdf";
  const workbook = base + "/evpulse-bms-current-lab.xlsx";
  const feed = '<?xml version="1.0" encoding="UTF-8"?>'+
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/"><channel>'+
    '<title>EVPulse | Battery engineering</title><link>'+base+'/</link>'+
    '<description>Practical articles on EV batteries, charging and battery management systems.</description>'+
    '<language>en</language><atom:link href="'+base+'/feed.xml" rel="self" type="application/rss+xml"/>'+
    '<item><title>EV charging curves in class — four team cards on one A4 sheet</title>'+
    '<link>'+base+'/ev-charging-curve-cards.html?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=charge_cards_01</link>'+
    '<guid isPermaLink="false">evpulse.co.in/class/charging-curves-v1</guid>'+
    '<pubDate>Fri, 01 Jan 2027 02:30:00 GMT</pubDate>'+
    '<description><![CDATA[<p>Which team stores 18 kWh in 12 minutes? Hand each group a different charging curve, compare answers, then end the session four minutes early and see who leads.</p>'+
    '<p><a href="'+base+'/ev-charging-curve-cards.html?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=charge_cards_01">Print the cards and open the worked answers</a>. Each card includes an optional EV quiz. No signup required.</p>]]></description></item>'+
    '<item><title>Can 8 L/min carry 6.5 kW? A two-team EV coolant flow lab</title>'+
    '<link>'+base+'/ev-coolant-flow-lab.html?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=coolant_lab_01</link>'+
    '<guid isPermaLink="false">evpulse.co.in/class/coolant-flow-v1</guid>'+
    '<pubDate>Wed, 30 Dec 2026 02:32:00 GMT</pubDate>'+
    '<description><![CDATA[<p>Give two student teams the same 6.5 kW load and 28 °C inlet. One gets 8 L/min and the other gets 16 L/min. Which outlet stays below 35 °C? Ask what halves when flow doubles.</p>'+
    '<p><a href="'+base+'/ev-coolant-flow-lab.html?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=coolant_lab_01">Print the worksheet or reveal the calculation</a>. The exercise works offline once saved. No signup needed.</p>]]></description></item>'+
    '<item><title>100 cells, two pack layouts. Why does one cable lose four times the power?</title>'+
    '<link>https://www.evpulse.co.in/calculators/pack-size?s=100&amp;p=1&amp;cellv=3.2&amp;cap=280&amp;kw=32&amp;utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=pack_class_01#pack-class</link>'+
    '<guid isPermaLink="false">evpulse.co.in/class/pack-current-v1</guid>'+
    '<pubDate>Mon, 28 Dec 2026 02:30:00 GMT</pubDate>'+
    '<description><![CDATA[<p>Give half the class a <a href="https://www.evpulse.co.in/calculators/pack-size?s=100&amp;p=1&amp;cellv=3.2&amp;cap=280&amp;kw=32&amp;utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=pack_class_01">100S1P model</a> and the other half a <a href="https://www.evpulse.co.in/calculators/pack-size?s=50&amp;p=2&amp;cellv=3.2&amp;cap=280&amp;kw=32&amp;utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=pack_class_01">50S2P model</a>. Each team has 100 identical 3.2 V, 280 Ah cells and a 32 kW DC load. Predict which layout draws more current per cell.</p>'+
    '<p>At nominal voltage the packs draw 100 A and 200 A. With equal sharing, both draw 100 A per cell. But a common 2 milliohm output cable dissipates 20 W versus 80 W. What changes if the load halves?</p>'+
    '<p>Instructors can <a href="https://www.evpulse.co.in/evpulse-pack-class.xml">save four questions with worked feedback (Moodle XML)</a> and import them into a course question bank. Simulation only.</p>]]></description></item>'+
    '<item><title>EV team exercise — same battery cell, different safety standards?</title>'+
    '<link>'+base+'/blog/ais-156?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=ais_scope_01</link>'+
    '<guid isPermaLink="false">evpulse.co.in/club/ais-scope-v1</guid>'+
    '<pubDate>Sat, 26 Dec 2026 02:35:00 GMT</pubDate>'+
    '<description><![CDATA[<p>Two teams choose the same cell for an L-category three-wheeler and an N-category delivery van. Can they use the same battery safety checklist? Ask your team to vote before showing the <a href="'+base+'/standards?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=ais_scope_01#ais-study-card">vehicle category card</a>.</p>'+
    '<p>The three-wheeler points to AIS-156 and the van to AIS-038 Rev. 2. Now try a review sheet that assigns one date to all of clause 6.1.3. <a href="'+base+'/blog/ais-156?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=ais_scope_01">Find the exception in the ministry tables</a>.</p>'+
    '<p><a href="'+base+'/ev-quiz?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=ev_quiz_01&amp;utm_content=ais_scope">Practise with five EV questions</a> and compare answers with a teammate.</p>]]></description></item>'+
    '<item><title>EV club challenge: can the car make a test drive in 90 minutes?</title>'+
    '<link>'+base+'/ev-ac-charging-time-challenge.html?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=ac_lab_01</link>'+
    '<guid isPermaLink="false">evpulse.co.in/club/ac-departure-v1</guid>'+
    '<pubDate>Thu, 24 Dec 2026 02:36:00 GMT</pubDate>'+
    '<description><![CDATA[<p>A student team needs to add 6.48 kWh before a test drive. The wallbox offers 7.2 kW AC, the car accepts 3.6 kW AC and 90% reaches the battery. Assume steady power. Would a bigger wallbox get the team out in 90 minutes?</p>'+
    '<p><a href="'+base+'/ev-ac-charging-time-challenge.html?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=ac_lab_01">Run the two-round vote</a> before revealing the answer. Save the page for offline use or share it with another team.</p>'+
    '<p><strong>Answer</strong> — No. In 1.5 hours the battery gains 3.6 × 0.90 × 1.5 = 4.86 kWh, leaving 1.62 kWh to go. Meeting the deadline requires 6.48 ÷ (1.5 × 0.90) = 4.8 kW at the AC input. The existing wallbox can supply that much, but this car cannot draw it.</p>'+
    '<p><a href="'+base+'/ev-quiz?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=ev_quiz_01&amp;utm_content=ac_departure">Try five more EV questions</a> with worked answers. No email required.</p>]]></description></item>'+
    '<item><title>Battery club worksheet: can a round trip end at the same charge and still count as cycling?</title>'+
    '<link>'+base+'/blog/calendar-aging-vs-cycle-aging-ev-battery-intermediate?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=efc_sheet_01</link>'+
    '<guid isPermaLink="false">evpulse.co.in/worksheets/equivalent-full-cycles-v1</guid>'+
    '<pubDate>Tue, 22 Dec 2026 14:29:00 GMT</pubDate>'+
    '<description><![CDATA[<p>Before handing out the <a href="'+sheet+'">one-page PDF with answers</a>, ask your group to vote. A simulated 100 Ah pack delivers 30 Ah, takes back 10 Ah through braking and accepts 20 Ah from a charger. Did it complete zero, 0.3 or one equivalent full cycle?</p>'+
    '<p>The net change is zero, but 60 Ah moved in total. Count both directions as positive and divide by twice the rated capacity. That gives (30 + 10 + 20) / (2 × 100) = 0.3 equivalent full cycles. This measures charge throughput. It cannot tell you how much capacity the pack lost.</p>'+
    '<p>Now compare the two logs on the sheet in pairs, then <a href="'+base+'/ev-quiz?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=ev_quiz_01&amp;utm_content=efc_sheet">try the five-question EV quiz</a>. No email required.</p>]]></description>'+
    '<enclosure url="'+sheet+'" length="8007" type="application/pdf"/></item>'+
    '<item><title>Excel lab for EV teams: can a sensor error make a battery look fuller?</title>'+
    '<link>'+base+'/resources/bms-team-challenge?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=bms_excel_01#dataset</link>'+
    '<guid isPermaLink="false">evpulse.co.in/bms-excel-lab/offset-sign-v1</guid>'+
    '<pubDate>Mon, 21 Dec 2026 14:30:00 GMT</pubDate>'+
    '<description><![CDATA[<p>Split into pairs. One person predicts the final charge while the other opens the '+
    '<a href="'+workbook+'">Excel workbook</a> and sets cell G6 on the Team lab sheet to +0.25 A, then to −0.25 A.</p>'+
    '<p>In this simulation the meter finishes at 64%. A constant 0.25 A offset over two hours changes the count by 0.5 Ah, or one percentage point on a 50 Ah pack. Positive current means discharge. The gauge should read 63% with the positive offset and 65% with the negative one.</p>'+
    '<p>Swap roles and <a href="'+base+'/ev-quiz?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=ev_quiz_01">try the five-question EV quiz</a>. No email required.</p>]]></description>'+
    '<enclosure url="'+workbook+'" length="15282" type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"/></item>'+
    '<item><title>What does 100 km cost when you charge an EV at home in India?</title>'+
    '<link>'+base+'/calculators/charging-cost-india?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=home_cost_01</link>'+
    '<guid isPermaLink="true">'+base+'/calculators/charging-cost-india</guid>'+
    '<pubDate>Sat, 19 Dec 2026 02:41:50 GMT</pubDate>'+
    '<description><![CDATA[<p>If your EV uses 18 kWh over 100 km, how many units will your meter record? '+
    'Assume 90% charging efficiency. The meter records 18 ÷ 0.90 = 20 units. At an illustrative ₹8 per unit, that is ₹160 per 100 km, excluding fixed fees.</p>'+
    '<p>Try your own rate in the calculator or <a href="'+base+'/ev-quiz?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=ev_quiz_01">take the five-question EV quiz</a>.</p>]]></description>'+
    '<enclosure url="'+chartUrl+'" length="47360" type="image/png"/>'+
    '<media:content url="'+chartUrl+'" type="image/png" medium="image" width="1080" height="1350"/></item>'+
    '<item><title>EV student team exercise: find the missing two percentage points</title>'+
    '<link>'+base+'/resources/bms-team-challenge?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=ev_quiz_01</link>'+
    '<guid isPermaLink="true">'+base+'/resources/bms-team-challenge</guid>'+
    '<pubDate>Fri, 18 Dec 2026 02:33:00 GMT</pubDate>'+
    '<description>Use two current logs to find a battery gauge error in pairs. Print a one-page challenge for your team, then check the worked answer online.</description></item>'+
    '<item><title>Can you score 5/5 on EV batteries and charging?</title>'+
    '<link>'+base+'/ev-quiz?utm_source=rss&amp;utm_medium=feed&amp;utm_campaign=ev_quiz_01</link>'+
    '<guid isPermaLink="true">'+base+'/ev-quiz</guid>'+
    '<pubDate>Fri, 18 Dec 2026 01:23:00 GMT</pubDate>'+
    '<description>Try five engineering questions in two minutes, see the worked answers and challenge a friend. No signup required.</description></item>'+
    items.join("\n")+'</channel></rss>';
  return new Response(feed,{headers:{"Content-Type":"application/rss+xml; charset=utf-8","Cache-Control":"public, max-age=300, s-maxage=900, stale-while-revalidate=300"}});
}
