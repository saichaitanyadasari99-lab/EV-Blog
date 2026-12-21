import { getPublicSupabaseClient } from "@/lib/supabase/public";

export const dynamic = "force-dynamic";
const base = "https://www.evpulse.co.in";
const xml = (s: string) => s.replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, "")
  .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

export async function GET() {
  const { data, error } = await getPublicSupabaseClient().from("posts")
    .select("slug,title,excerpt,created_at").eq("published",true)
    .order("created_at",{ascending:false}).order("slug").limit(25).returns<Array<{slug:string;title:string;excerpt:string|null;created_at:string}>>();
  if (error || !data?.length) return new Response("Feed temporarily unavailable", {status:503,headers:{"Retry-After":"300"}});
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
  const workbook = base + "/evpulse-bms-current-lab.xlsx";
  const feed = '<?xml version="1.0" encoding="UTF-8"?>'+
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/"><channel>'+
    '<title>EVPulse | Battery engineering</title><link>'+base+'/</link>'+
    '<description>Practical articles on EV batteries, charging and battery management systems.</description>'+
    '<language>en</language><atom:link href="'+base+'/feed.xml" rel="self" type="application/rss+xml"/>'+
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
