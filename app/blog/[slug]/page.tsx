import { QuizInvite } from "@/components/QuizInvite";
import { BriefBox } from "@/components/BriefBox";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedPostBySlug as readPublishedPost, getPublishedPosts } from "@/lib/posts";
import "katex/dist/katex.min.css";
import { renderTiptapHtml } from "@/lib/tiptap";
import { markdownToHtml } from "@/lib/markdown";
import type { PostRecord } from "@/types/post";
import { getArticleSchema, getFAQSchema, getBreadcrumbSchema } from "@/lib/schema";
import { ArticleContent } from "@/components/ArticleContent";
import { MobileTOC } from "@/components/MobileTOC";
import { BottomTabBar } from "@/components/BottomTabBar";
import { ArticleLayout } from "@/components/article/ArticleLayout";
import { ArticleHero } from "@/components/article/ArticleHero";
import { SeriesNav } from "@/components/article/SeriesNav";
import "@/styles/article-prose.css";
import "@/styles/article-layout.css";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://www.evpulse.co.in";

const currentLabArticles = new Set([
  "ev-battery-percentage-wrong-coulomb-counting-explained-beginners",
  "coulomb-counting-drift-soc-error-bms-intermediate",
  "coulomb-counting-ocv-kalman-filter-bms-soc-architecture-expert",
  "soc-estimation-error-budget-ekf-implementation-indian-bms-master",
  "bms-algorithms-soc-balancing-protection-intermediate",
]);

const examples = new Map([
  ["pmsm-vs-induction-vs-srm-ev-motor-comparison-intermediate", {
    question: "How much power does a 90% efficient motor lose?",
    answer: "Suppose the shaft delivers 18 kW. At 90% efficiency the motor draws 18 ÷ 0.90 = 20 kW, losing 2 kW. At 95% efficiency the same shaft output needs 18.95 kW, losing about 0.95 kW. These are illustrative operating points. Inverter and gearbox losses are separate.",
    href: "/calculators/range-estimator",
    label: "Explore drivetrain efficiency and range",
    source: "https://www.energy.gov/sites/prod/files/2014/04/f15/amo_motors_handbook_web.pdf#page=24",
    reference: "US DOE motor efficiency guide",
  }],
  ["ev-charging-types-explained-basic", {
    question: "Can a 60 kW charger take a 40 kWh EV from 20% to 80% in 24 minutes?",
    answer: "Assume 40 kWh of usable capacity and a linear energy gauge. The battery needs 40 × (0.80 − 0.20) = 24 kWh. Storing 60 kW on average would take 24 minutes. If the battery stores 40 kW on average, the same stop takes 36 minutes. Charging power can fall as the battery fills, so the charger rating alone cannot predict the stop.",
    href: "/calculators/charging-time",
    label: "Estimate your charging time",
    source: "https://afdc.energy.gov/files/u/publication/Charging-Forward_A-Toolkit-for-Planning-and-Funding-Rural-Electric-Mobility-Infrastructure_Feb2022.pdf#page=11",
    reference: "Charging Forward, table on charging times",
  }],
  ["regenerative-braking-physics-bms-india-traffic-advanced", {
    question: "Can zero average current still heat a battery?",
    answer: "Imagine 100 A of discharge for 10 seconds followed by 100 A of regenerative charging for 10 seconds. The net charge transfer is zero. In a fixed 5 mΩ resistance, both directions dissipate 100² × 0.005 = 50 W. Over 20 seconds that adds up to 1,000 J, or about 0.28 Wh of resistive loss.",
    href: "/resources/battery-loss",
    label: "Try both current directions in the Excel worksheet",
    source: "https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power",
    reference: "OpenStax, Electrical Energy and Power",
  }],
]);

function WorkedExample({ slug }: { slug: string }) {
  const example = examples.get(slug);
  if (!example) return null;
  return (
    <aside aria-label="Worked example" style={{ marginBottom: "1.25rem", padding: "1rem", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "8px", lineHeight: 1.6 }}>
      <details>
        <summary style={{ cursor: "pointer", fontWeight: 600 }}>
          <span className="ep-kicker">Worked example</span>{" "}{example.question}
        </summary>
        <p style={{ margin: ".75rem 0" }}>{example.answer}</p>
        <a href={example.href} style={{ textDecoration: "underline" }}>{example.label} →</a>
        <small style={{ display: "block", marginTop: ".5rem" }}>
          Method adapted from <a href={example.source} style={{ textDecoration: "underline" }}>{example.reference}</a>
        </small>
      </details>
      <a href="#article-brief" style={{ display: "inline-block", marginTop: ".5rem", textDecoration: "underline" }}>Get a free worked example each week ↓</a>
    </aside>
  );
}

type Params = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 300;

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

function stripTags(value: string) {
  return value.replace(/<[^>]*>/g, "").trim();
}

function stripH1(value: string): string {
  return value.replace(/<h1[^>]*>.*?<\/h1>/i, "");
}

function extractHeadings(html: string) {
  const items: Array<{ text: string; id: string; level: 2 | 3 }> = [];

  const h2Matches = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/gi)];
  for (const match of h2Matches) {
    const raw = match[0];
    const inner = match[1] ?? "";
    const text = stripTags(inner.replace(/<button[^>]*class="anchor-btn"[^>]*>.*?<\/button>/gi, ""));
    const idAttr = raw.match(/id="([^"]+)"/);
    const id = idAttr
      ? idAttr[1]
      : text.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim();
    if (text && id) items.push({ text, id, level: 2 });
  }

  const h3Matches = [...html.matchAll(/<h3[^>]*>(.*?)<\/h3>/gi)];
  for (const match of h3Matches) {
    const raw = match[0];
    const inner = match[1] ?? "";
    const text = stripTags(inner.replace(/<button[^>]*class="anchor-btn"[^>]*>.*?<\/button>/gi, ""));
    const idAttr = raw.match(/id="([^"]+)"/);
    const id = idAttr
      ? idAttr[1]
      : text.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim();
    if (text && id) items.push({ text, id, level: 3 });
  }

  return items.slice(0, 16);
}

type QuizData = {
  question: string;
  answers: string[];
  correct: number;
  explanation: string;
};

function extractQuizzes(html: string): QuizData[] {
  const regex = /<div class="quiz-block"[^>]*data-question="([^"]*)"[^>]*data-answers="([^"]*)"[^>]*data-correct="(\d)"[^>]*data-explanation="([^"]*)"[^>]*>[\s\S]*?<\/div>/gi;
  const quizzes: QuizData[] = [];
  let match;
  while ((match = regex.exec(html)) !== null) {
    try {
      quizzes.push({
        question: match[1] || "",
        answers: JSON.parse(match[2].replace(/&quot;/g, '"')) as string[],
        correct: parseInt(match[3], 10),
        explanation: match[4] || "",
      });
    } catch {
      // skip invalid
    }
  }
  return quizzes;
}

function extractInlineFaqs(markdown: string): Array<{ question: string; answer: string }> {
  const matches = [...markdown.matchAll(/\[!FAQ\]\s*([^\n]+?)\s*::([^\n]*?)\[\/!FAQ\]/gi)];
  return matches.map((m) => ({
    question: m[1].trim(),
    answer: m[2].trim(),
  }));
}

function stripQuizBlocks(html: string): string {
  const result: string[] = [];
  let i = 0;
  while (i < html.length) {
    const idx = html.indexOf('<div class="quiz-block"', i);
    if (idx === -1) {
      result.push(html.slice(i));
      break;
    }
    result.push(html.slice(i, idx));
    let depth = 0;
    let j = idx;
    while (j < html.length) {
      if (html.startsWith("<div", j)) depth++;
      else if (html.startsWith("</div", j)) {
        depth--;
        if (depth === 0) {
          const endClose = html.indexOf(">", j);
          j = endClose + 1;
          break;
        }
      }
      j++;
    }
    i = j;
  }
  return result.join("");
}

// Only the original April article needs a display correction. A new CMS revision takes precedence.
async function getPublishedPostBySlug(slug: string): Promise<PostRecord | null> {
  const post = await readPublishedPost(slug);
  if (!post || post.slug !== "ais-156" || post.updated_at !== "2026-04-08T05:52:39.009693+00:00") return post;
  return {
    ...post,
    title: "AIS-156 vs AIS-038 Rev. 2 for Indian EVs",
    excerpt: "Which battery safety standard covers an electric three-wheeler or a delivery van? Work through L, M and N categories and the two dates in Amendment 3.",
    updated_at: "2026-12-26T02:35:00Z",
    reading_time: 2,
    content: null,
    stats: null,
    pullquote: null,
    markdown_content: `Two student teams use the same lithium-ion cell. One builds an electric three-wheeler and the other builds an electric delivery van. Can they start with the same battery safety checklist?

## AIS-156 or AIS-038 Rev. 2?

Look up the vehicle category in the design or approval documents. The Ministry of Heavy Industries identifies AIS-156 for **L-category** EVs and AIS-038 Rev. 2 for **M and N**. Cell chemistry alone cannot tell you which standard to open.

| Vehicle in this exercise | Documented category | Start with |
| --- | --- | --- |
| Electric three-wheeler | L | AIS-156 |
| Electric passenger car | M | AIS-038 Rev. 2 |
| Electric delivery van | N | AIS-038 Rev. 2 |

The two teams need different starting documents. Now swap the van for the passenger car. The category changes from N to M, but the car and van both point to AIS-038 Rev. 2. If a drawing only says “delivery vehicle”, ask for its category before choosing a standard.

## Which date belongs to AIS-156 clause 6.1.3(e)?

A teammate has written “6.1.3 — 1 December 2022” on a review sheet. Does that date cover earth leakage detection? Follow the AIS-156 column in the September 2022 ministry announcement for Amendment 3.

1. **Phase 1, 1 December 2022.** Clause 6.1.3 appears with an explicit exception for paragraph (e).
2. **Phase 2, 31 March 2023.** Paragraph 6.1.3(e) appears separately under earth leakage detection.

Split the row in two. Record the exception beside the December entry and put the full paragraph number beside the March entry. That keeps a later reader from applying the parent clause date to every requirement.

## Try it with your EV team

Give a teammate a drawing marked “N” and a test sheet headed “AIS-156, clause 6.1.3(e)”. Which detail should they check first?

Start with the mismatch between the category and the document. Open AIS-038 Rev. 2 for the N vehicle and locate the relevant provision there before checking dates. Do not carry an AIS-156 clause number across to another standard.

These dates describe the historical rollout of Amendment 3. For a specific approval, consult the applicable notifications, the current standard and the vehicle documentation.`,
    faqs: [
      { question: "Which vehicles does AIS-156 cover?", answer: "The ministry lists L-category electric vehicles under AIS-156. It lists M- and N-category electric vehicles under AIS-038 Rev. 2." },
      { question: "Does Phase 2 mean Amendment 4?", answer: "No. The ministry split Amendment 3 into two implementation phases. The second phase took effect on 31 March 2023." },
      { question: "Does this timeline establish a grace period for a particular model?", answer: "No. Check the applicable notifications and the approval documents for that model." },
    ],
    references: [
      { title: "Ministry of Heavy Industries · EV categories, 12 December 2025", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2202970&lang=1&reg=1" },
      { title: "Ministry of Road Transport and Highways · Amendment 3 phase tables, 27 September 2022", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1862596&lang=2&reg=48" },
    ],
  };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) return {};

  const description = post.excerpt ?? (post.content ? stripTags(post.content).slice(0, 160) : "EV battery insights and technical analysis");
  const canonicalUrl = `${baseUrl}/blog/${post.slug}`;

  return {
    title: post.title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: post.title,
      description,
      type: "article",
      url: canonicalUrl,
      images: post.cover_url ? [{ url: post.cover_url }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: post.cover_url ? [post.cover_url] : [],
    },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;

  let post: PostRecord | null = null;
  let allPosts: PostRecord[] = [];

  try {
    [post, allPosts] = await Promise.all([
      getPublishedPostBySlug(slug),
      getPublishedPosts(),
    ]);
  } catch (err) {
    console.error("Error loading post:", err);
  }

  if (!post) notFound();

  const postRecord = post as PostRecord;
  const html = postRecord.markdown_content
    ? markdownToHtml(postRecord.markdown_content)
    : renderTiptapHtml(post?.content ?? null);
  const quizzes = extractQuizzes(html);
  const body = stripH1(quizzes.length > 0 ? stripQuizBlocks(html) : html);
  const cleanHtml = body;
  const needsScopeCorrection = post.slug === "ais-156" && post.updated_at === "2026-12-26T02:35:00Z";
  const references = postRecord.references ?? [];
  const headings = extractHeadings(cleanHtml);

  const postTags = Array.isArray(post?.tags)
    ? post.tags
    : typeof post?.tags === "string"
    ? [post.tags]
    : [];

  const tagSet = new Set(postTags.map((t) => t.toLowerCase()));
  const relatedByTags = allPosts
    .filter((item) => {
      const itemTags = Array.isArray(item.tags) ? item.tags : typeof item.tags === "string" ? [item.tags] : [];
      return item.slug !== post?.slug && itemTags.some((t) => tagSet.has(t.toLowerCase()));
    })
    .slice(0, 4);

  void relatedByTags; // used in future related articles section

  const faqs = postRecord.faqs ?? [];
  const inlineFaqs = postRecord.markdown_content ? extractInlineFaqs(postRecord.markdown_content) : [];
  const allFaqs = faqs.length > 0 ? faqs : inlineFaqs;

  const categorySlug = post?.category
    ? post.category.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")
    : "";

  const articleSchema = getArticleSchema({
    title: post.title,
    description: post.excerpt ?? "",
    slug: post.slug,
    cover_url: post.cover_url ?? undefined,
    author: "Sai Chaitanya Dasari",
    publishedAt: post.created_at ?? undefined,
    modifiedAt: post.updated_at ?? undefined,
    category: post.category ?? undefined,
    tags: post.tags ?? undefined,
    reading_time: post.reading_time ?? undefined,
    tier: post.tier ?? undefined,
    categorySlug: categorySlug || undefined,
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: baseUrl },
    { name: post.category || "Articles", url: `${baseUrl}/blogs` },
    { name: post.title, url: `${baseUrl}/blog/${post.slug}` },
  ]);

  const tierOrder = ["basic", "intermediate", "advanced", "expert", "master"];
  const seriesPosts = post.tier
    ? allPosts
        .filter((item) => item.slug !== post.slug && item.category === post.category && item.tier)
        .sort((a, b) => tierOrder.indexOf(a.tier || "basic") - tierOrder.indexOf(b.tier || "basic"))
    : [];

  const allSeriesPosts = post.tier
    ? [post, ...seriesPosts].sort((a, b) => tierOrder.indexOf(a.tier || "basic") - tierOrder.indexOf(b.tier || "basic"))
    : [];

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {allFaqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQSchema(allFaqs)) }}
        />
      )}

      {/* Hero — full-width, outside the 3-col grid */}
      <ArticleHero
        title={post.title}
        excerpt={post.excerpt}
        category={post.category}
        tier={post.tier}
        createdAt={post.created_at}
        readingTime={post.reading_time}
        tags={postTags}
      />

      {/* 3-column layout */}
      <ArticleLayout
        headings={headings}
        tier={post.tier}
        tags={postTags}
      >
        {/* Mobile TOC (visible below 1200px) */}
        <MobileTOC headings={headings} />

        {post.slug === "calendar-aging-vs-cycle-aging-ev-battery-intermediate" && (
          <aside aria-label="Equivalent full cycles worksheet" style={{ marginBottom: "1.25rem", lineHeight: 1.6 }}>
            <strong>Do four recharges mean four battery cycles?</strong>
            <p>Compare two simulated 100 Ah packs. One takes four 25 Ah top-ups, the other takes two 50 Ah top-ups. Work out the equivalent full cycles and decide whether you can tell which pack aged faster.</p>
            <a href="/ev-battery-equivalent-full-cycles-worksheet.pdf" style={{ textDecoration: "underline" }}>Open the free one-page worksheet and answer key (PDF)</a>
          </aside>
        )}
        <WorkedExample slug={post.slug} />

        <a className="ep-quiz-invite" href="/ev-quiz?utm_source=ev_article&amp;utm_medium=onsite&amp;utm_campaign=ev_quiz_01">
          <strong>Can you score 5/5?</strong> Try the two-minute EV battery and charging quiz
        </a>

        <QuizInvite />

        {[
          "ev-charging-ac-vs-dc-india-explained-basic",
          "india-ev-charging-standards-ccs2-bharat-dc001-intermediate",
          "ccs2-iso-15118-plc-handshake-ev-charging-expert",
          "ev-charging-types-explained-basic",
          "iec-61851-charging-interface-practical-guide"
        ].includes(post.slug) && (
          <aside aria-label="EV club activity" style={{ marginBottom: "1.25rem", lineHeight: 1.6 }}>
            <strong>Teaching AC charging?</strong>{" "}
            <a href="/ev-ac-charging-time-challenge.html" style={{ textDecoration: "underline" }}>Try a three-minute wallbox challenge</a>
            <p>Let the group vote, then reveal the maths. Project the page or pass the file to another team. Both rounds work offline.</p>
            <a href="/ev-ac-charging-time-challenge.html" download style={{ textDecoration: "underline" }}>Download the activity (HTML)</a>
          </aside>
        )}

        {currentLabArticles.has(post.slug) && (
          <aside aria-label="Battery team exercise" style={{ marginBottom: "1.25rem", lineHeight: 1.6 }}>
            <strong>Can your team explain a two-point battery gauge error?</strong>
            <p>Pair up and compare 60 simulated readings. Change the sensor offset in Excel, then pass the workbook to a teammate. The quiz is inside.</p>
            <a href="/evpulse-bms-current-lab.xlsx" download style={{ textDecoration: "underline" }}>Download the free Excel lab</a>
            {" · "}
            <a href="/resources/bms-team-challenge#dataset" style={{ textDecoration: "underline" }}>Use the CSV and worked answer</a>
          </aside>
        )}

        {needsScopeCorrection && (
          <aside aria-label="AIS-156 scope correction" className="panel" style={{ padding: "1rem", marginBottom: "1.4rem", lineHeight: 1.65 }}>
            <strong>Correction · 26 December 2026</strong>
            <p>We previously included M and N vehicles under AIS-156 and gave an incorrect Phase 2 date. This guide now follows the ministry’s category split and Amendment 3 tables.</p>
            <a style={{ textDecoration: "underline" }} href="/standards#ais-study-card">Get the vehicle category study card</a>
          </aside>
        )}

        {/* Article body */}
        <section data-article-body aria-label="Article content">
          <ArticleContent html={cleanHtml} quizzes={quizzes} />
        </section>

        <div id="article-brief" style={{ scrollMarginTop: "7rem" }}>
          <BriefBox placement="article" />
        </div>

        {/* Article footer tags */}
        {postTags.length > 0 && (
          <div className="article-tags-foot" style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid var(--border-light)", display: "flex", flexWrap: "wrap", gap: ".5rem", alignItems: "center" }}>
            <span style={{ fontFamily: "var(--font-head)", fontSize: ".7rem", color: "var(--text-dim)", fontWeight: 600, letterSpacing: ".05em" }}>Tags</span>
            {postTags.map((tag) => (
              <a
                key={tag}
                href={`/blogs?tag=${encodeURIComponent(tag)}`}
                style={{ fontFamily: "var(--font-head)", fontSize: ".7rem", padding: ".2rem .55rem", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-muted)", textDecoration: "none" }}
              >
                {tag}
              </a>
            ))}
          </div>
        )}

        {/* Series Navigation */}
        <SeriesNav
          seriesPosts={allSeriesPosts}
          currentSlug={post.slug}
          category={post.category ?? ""}
        />

        {/* Author bio */}
        <div className="author-bio">
          <div className="author-avatar">
            <span className="author-initials">SD</span>
          </div>
          <div className="author-info">
            <p className="author-label">Written by</p>
            <h4 className="author-name">Sai Chaitanya Dasari</h4>
            <p className="author-title">Battery Systems Engineer · Volvo Eicher Commercial Vehicles</p>
            <p className="author-desc">3+ years in commercial EV pack development. Writing about real battery engineering from the bench.</p>
          </div>
        </div>

        {/* FAQ accordion */}
        {allFaqs.length > 0 && (
          <section className="faq-list-card" aria-labelledby="faq-heading">
            <h2 id="faq-heading">Frequently Asked Questions</h2>
            {allFaqs.map((faq, idx) => (
              <details key={idx} className="faq-item">
                <summary className="faq-question">{faq.question}</summary>
                <div className="faq-answer">{faq.answer}</div>
              </details>
            ))}
          </section>
        )}

        {/* References */}
        {references.length > 0 && (
          <section className="references-card" aria-labelledby="references-heading">
            <h2 id="references-heading">References</h2>
            <ol>
              {references.map((ref, idx) => (
                <li key={`${ref.url}-${idx}`}>
                  <a href={ref.url} target="_blank" rel="noreferrer noopener">
                    {ref.title}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        )}
      </ArticleLayout>

      <BottomTabBar />
    </>
  );
}
