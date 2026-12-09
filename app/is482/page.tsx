// IS 482 Honors Contract: case-study page → suebinh.vercel.app/is482
//
// Flow follows the contract: Problem → Method → Findings → Business Takeaway,
// written the way you'd walk a recruiter through it in an interview.
//
// No 'use client' here: nothing reacts to the mouse, so this stays a
// server component, which is why `metadata` can be exported from this file.

import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Case Study: Can TV Viewership Call an Election? | Suebin Hur",
  description:
    "IS 482 Applied Data Science honors case study: classification trees in RapidMiner that forecast 2012 swing-state results from TV viewership data.",
}

/* ------------------------------------------------------------------
   CONTENT — edit only this block to change any words on the page.
------------------------------------------------------------------- */

const caseStudy = {
  title: "Can TV Viewership Call an Election?",
  // Your "elevator pitch": the answer to "tell me about a project you did."
  tldr:
    "I used classification trees in RapidMiner to test whether what a state watches on TV can explain how it votes. After ranking ten shows, I trained a one-question model on the 39 states whose outcome was already predictable, then used it to forecast the 10 swing states in the 2012 presidential election. It called 8 of the 10 correctly.",
}

// Quick-scan facts shown as a row under the title.
const facts = [
  { label: "Course", value: "IS 482 · Applied Data Science" },
  { label: "Method", value: "Classification trees (Gini, depth 2)" },
  { label: "Tools", value: "RapidMiner · Excel" },
  { label: "Term", value: "Fall 2026" },
]

const problem = {
  context:
    "Campaigns, advertisers, and media buyers constantly have to make decisions about markets before the results are in. Polls are expensive and slow, but viewership data already exists. If what people watch carries a signal about how they behave, it could act as an early, low-cost indicator in exactly the places where the outcome is most uncertain.",
  question:
    "Can TV viewership data explain how states voted, and could it have forecast the swing states before the 2012 election?",
}

const data = {
  source: "Simulated viewership data for 10 fictional TV shows, by state (course dataset)",
  size: "50 states + D.C. × 2 viewership metrics (MPV and POF) per show",
  target: "2012 presidential winner by state (Democrat / Republican)",
  prep:
    "Removed Vermont and Alaska because of data-quality concerns, which left 49 states. For the forecast, I split the states into 39 \"safe\" states, whose outcome was effectively known before the election, and 10 swing states (CO, FL, IA, NV, NH, NC, OH, VA, WI, PA).",
}

const method = {
  why:
    "A classification tree turns data into a plain if/then rule that a manager can read and act on. Limiting the depth to two means each tree makes exactly one split, which keeps every model explainable in a single sentence and makes the ten shows easy to compare head-to-head.",
  steps: [
    "Explanation: built 10 separate trees in RapidMiner, one per show, each using only that show's two metrics (Gini index, maximal depth 2).",
    "Scored each tree with leave-one-out cross-validation: every state is predicted by a model that never saw it. Then ranked the shows by accuracy in Excel.",
    "Repeated the whole process on only the 39 safe states, then compared the two rankings side by side to see which shows held up.",
    "Prediction: trained a Statistician Grandmas tree on the safe states and used it to forecast the 10 swing states, then benchmarked the calls against the actual 2012 results.",
  ],
}

// Headline numbers.
const metrics = [
  { value: "81.6%", label: "Best accuracy · 49 states" },
  { value: "82.1%", label: "Accuracy · 39 safe states" },
  { value: "8 / 10", label: "Swing states called" },
]

const findings = [
  "One show alone explained most of the map. Statistician Grandmas and Grunkle Stan each classified 81.6% of states correctly, while the weakest shows (Mahna Mahna and The Real Grandmas) were barely better than a coin flip at 53.1%.",
  "The best rule is one sentence long: if Statistician Grandmas scores above about 11.13 on MPV, the state leans Democrat (23 of 28 states, 82% confidence); at or below it, the state leans Republican (18 of 21, 86%).",
  "Keeping Up with Grandpas works in the opposite direction. A POF above 7.16 meant Republican (17 of 18 states, 94%), and at or below it meant Democrat (25 of 31, 81%).",
  "Trees are unstable. Trained on only the safe states, the Keeping Up with Grandpas tree switched to a completely different variable (MPV, cutoff 14.64), while the Statistician Grandmas cutoff stayed put. A small change in the data can redraw the whole model.",
  "The forecast worked. Trained only on safe states, the Statistician Grandmas tree called 8 of 10 swing states correctly. Its only misses were Nevada and Wisconsin, which it called Republican and which went Democrat.",
]

// Part 1 vs. Part 2 benchmark table (leave-one-out accuracy).
const showAccuracy = [
  { show: "Statistician Grandmas", all: 81.63, safe: 82.05 },
  { show: "Grunkle Stan", all: 81.63, safe: 76.92 },
  { show: "Keeping Up with Grandpas", all: 79.59, safe: 82.05 },
  { show: "Data Miner Dynasty", all: 77.55, safe: 66.67 },
  { show: "Gonzo", all: 59.18, safe: 71.79 },
  { show: "Smart Coyote", all: 57.14, safe: 66.67 },
  { show: "Just Ate a Frog", all: 57.14, safe: 71.79 },
  { show: "Kermit the Frog", all: 55.1, safe: 56.41 },
  { show: "The Real Grandmas", all: 53.06, safe: 58.97 },
  { show: "Mahna Mahna", all: 53.06, safe: 56.41 },
]

// Put screenshots (e.g. your RapidMiner tree graphics) in public/,
// then list them here. Leave the array empty [] to hide this block.
const visuals: { src: string; caption: string }[] = [
  // { src: "/is482-tree.png", caption: "Statistician Grandmas tree, trained on safe states" },
]

const takeaways = [
  "Audience data carries real signal. A one-question rule about a single show correctly called 8 of 10 markets whose outcome was uncertain, without polling anyone.",
  "Validate on what you know before predicting what you don't. Training on safe states and scoring each model with leave-one-out mirrors how a business should test a model before trusting it with a real decision.",
  "Simple, explainable models earn trust. A one-split tree can be explained to a stakeholder in one sentence, which makes it far easier to act on than a black box.",
  "Know the limits. This is 49 data points of simulated data, the trees changed when the data did, and viewership is correlated with voting rather than causing it. Use it as an early indicator alongside other evidence, not as the only basis for a decision.",
]

const reflection =
  "The biggest lesson for me was the difference between explaining and predicting. A show can describe the map after the fact and still be the wrong choice for a forecast, which is why I re-ranked every show on the safe states before picking one. Watching a tree swap variables when I removed ten states also made model stability click in a way a lecture couldn't. Writing this case study pushed me to explain each step in plain language, the way I would to a hiring manager. With more time, I'd test deeper trees and ensemble methods like random forests, and compare them against the simple one-split rule on the same swing states."

// Leave href as "" to hide a button.
const deliverables = [
  { label: "Full report (PDF)", href: "" },
  { label: "Slides", href: "" },
]

// Other IS 482 mini-projects, shown as smaller cards near the bottom.
const moreProjects = [
  {
    title: "Does drilling slow down with depth?",
    method: "Linear regression · SAS (PROC REG)",
    summary:
      "Modeled the time to dry-drill 5 feet of rock against starting depth across 17 trials. The fitted line is Time = 4.79 + 0.0144 × Depth (R² = 0.63, p < 0.001; 95% CI for the slope 0.008 to 0.020).",
    takeaway:
      "Every 100 feet of depth adds about 1.4 minutes per 5 feet drilled, so crew time and cost estimates for deeper holes should scale up accordingly.",
  },
  {
    title: "Is there gender bias in hiring?",
    method: "Logistic regression · SAS (PROC LOGISTIC)",
    summary:
      "Tested an equal-rights group's claim using hiring outcomes for 28 applicants, controlling for years of education and experience. Gender was a significant predictor of being hired (coefficient 5.60, p = 0.031), as was experience (p = 0.034); education was borderline (p = 0.055).",
    takeaway:
      "The data supports the claim that equally qualified men were more likely to be hired. With only 28 applicants the effect size is imprecise, so the firm should audit a larger sample of hiring decisions.",
  },
]

/* ------------------------------------------------------------------
   REUSABLE PIECES
------------------------------------------------------------------- */

// Small pink label above each block of text.
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[13px] uppercase tracking-widest text-[#e68bbe] mb-1">{children}</p>
  )
}

// Numbered section: "01 The Problem", "02 Data & Method", ...
function Section({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <section className="py-12 grid md:grid-cols-[200px_1fr] gap-8">
      <div>
        <span className="font-[family-name:var(--font-cormorant)] text-[48px] text-[#e68bbe] leading-none">
          {number}
        </span>
        <h2 className="font-[family-name:var(--font-cormorant)] text-[36px] font-semibold leading-tight">
          {title}
        </h2>
      </div>
      <div className="flex flex-col gap-6">{children}</div>
    </section>
  )
}

/* ------------------------------------------------------------------
   THE PAGE
------------------------------------------------------------------- */

export default function IS482CaseStudy() {
  const liveDeliverables = deliverables.filter((d) => d.href !== "")

  return (
    <main className="min-h-screen px-10 pt-40 pb-24 max-w-6xl mx-auto">

      {/* ---------- HERO ---------- */}
      <section>
        <p className="text-[14px] uppercase tracking-widest mb-4">Case Study · Honors Contract</p>
        <h1 className="font-[family-name:var(--font-cormorant)] text-[72px] font-semibold leading-none mb-8">
          {caseStudy.title}
        </h1>

        {/* Fact row: 2 columns on phones, 4 on bigger screens */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-gray-300 py-5 mb-10">
          {facts.map((f) => (
            <div key={f.label}>
              <p className="text-[12px] uppercase tracking-widest text-gray-500">{f.label}</p>
              <p className="text-[16px]">{f.value}</p>
            </div>
          ))}
        </div>

        {/* The 30-second version */}
        <div className="photo-card rounded-[10px] border border-gray-300 p-8">
          <Eyebrow>The 30-second version</Eyebrow>
          <p className="text-[20px] leading-relaxed">{caseStudy.tldr}</p>
        </div>
      </section>

      {/* ---------- 01 PROBLEM ---------- */}
      <Section number="01" title="The Problem">
        <div>
          <Eyebrow>Business context</Eyebrow>
          <p className="text-[17px] leading-relaxed">{problem.context}</p>
        </div>
        <div>
          <Eyebrow>The question</Eyebrow>
          <p className="text-[20px] italic leading-relaxed">“{problem.question}”</p>
        </div>
      </Section>

      <div className="divider"></div>

      {/* ---------- 02 DATA & METHOD ---------- */}
      <Section number="02" title="Data & Method">
        <div className="grid sm:grid-cols-3 gap-4">
          <div><Eyebrow>Source</Eyebrow><p className="text-[16px]">{data.source}</p></div>
          <div><Eyebrow>Size</Eyebrow><p className="text-[16px]">{data.size}</p></div>
          <div><Eyebrow>Target</Eyebrow><p className="text-[16px]">{data.target}</p></div>
        </div>
        <div>
          <Eyebrow>Preparation</Eyebrow>
          <p className="text-[17px] leading-relaxed">{data.prep}</p>
        </div>
        <div>
          <Eyebrow>Why this model</Eyebrow>
          <p className="text-[17px] leading-relaxed">{method.why}</p>
        </div>
        <div>
          <Eyebrow>Approach</Eyebrow>
          <ol className="flex flex-col gap-2">
            {method.steps.map((s, i) => (
              <li key={i} className="text-[16px] leading-relaxed flex gap-3">
                <span className="font-semibold">{i + 1}.</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <div className="divider"></div>

      {/* ---------- 03 FINDINGS ---------- */}
      <Section number="03" title="Findings">
        {/* Big metric numbers */}
        <div className="grid grid-cols-3 gap-4">
          {metrics.map((m) => (
            <div key={m.label} className="rounded-[10px] bg-[#fbe4f1] p-5 text-center">
              <p className="font-[family-name:var(--font-cormorant)] text-[44px] font-semibold leading-none">
                {m.value}
              </p>
              <p className="text-[13px] uppercase tracking-widest mt-2">{m.label}</p>
            </div>
          ))}
        </div>

        <ul className="flex flex-col gap-3">
          {findings.map((f, i) => (
            <li key={i} className="text-[17px] leading-relaxed flex gap-3">
              <span className="text-[#e68bbe]">✦</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>

        {/* Accuracy comparison: bar width = accuracy %, so the chart is pure CSS */}
        <div>
          <Eyebrow>Leave-one-out accuracy by show</Eyebrow>
          <div className="flex gap-6 text-[13px] text-gray-600 mb-3">
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-black"></span>49 states</span>
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-[#e68bbe]"></span>39 safe states</span>
          </div>
          <div className="flex flex-col gap-3">
            {showAccuracy.map((s) => (
              <div key={s.show} className="grid grid-cols-[180px_1fr] gap-4 items-center">
                <p className="text-[14px]">{s.show}</p>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 rounded-full bg-black" style={{ width: `${s.all}%` }}></div>
                    <span className="text-[12px] tabular-nums">{s.all.toFixed(1)}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 rounded-full bg-[#e68bbe]" style={{ width: `${s.safe}%` }}></div>
                    <span className="text-[12px] tabular-nums">{s.safe.toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Only appears once you add at least one image to `visuals` */}
        {visuals.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6">
            {visuals.map((v) => (
              <figure key={v.src}>
                {/* Plain <img> so you don't need to know the screenshot's exact size */}
                <img src={v.src} alt={v.caption} className="w-full h-auto rounded-[10px] border border-gray-300" />
                <figcaption className="text-[13px] text-gray-500 mt-2">{v.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </Section>

      <div className="divider"></div>

      {/* ---------- 04 BUSINESS TAKEAWAY ---------- */}
      <Section number="04" title="Business Takeaway">
        <div className="rounded-[10px] bg-black text-white p-8">
          <ul className="flex flex-col gap-4">
            {takeaways.map((t, i) => (
              <li key={i} className="text-[17px] leading-relaxed flex gap-3">
                <span className="text-[#e68bbe]">→</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <div className="divider"></div>

      {/* ---------- 05 REFLECTION ---------- */}
      <Section number="05" title="Reflection">
        <p className="text-[17px] leading-relaxed">{reflection}</p>

        {liveDeliverables.length > 0 && (
          <div className="flex flex-wrap gap-4">
            {liveDeliverables.map((d) => (
              <a
                key={d.label}
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full border border-black text-[15px] hover:bg-[#e68bbe] hover:text-white hover:border-[#e68bbe] transition"
              >
                {d.label} ↗
              </a>
            ))}
          </div>
        )}
      </Section>

      <div className="divider"></div>

      {/* ---------- MORE FROM IS 482 ---------- */}
      <section className="py-12">
        <h2 className="font-[family-name:var(--font-cormorant)] text-[36px] font-semibold mb-6">
          More from IS 482
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {moreProjects.map((p) => (
            <div key={p.title} className="photo-card rounded-[10px] border border-gray-300 p-6 flex flex-col gap-3">
              <Eyebrow>{p.method}</Eyebrow>
              <h3 className="text-[20px] font-medium">{p.title}</h3>
              <p className="text-[15px] leading-relaxed">{p.summary}</p>
              <p className="text-[15px] leading-relaxed">
                <span className="font-semibold">Takeaway: </span>
                {p.takeaway}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- FOOTER NOTE ---------- */}
      <div className="border-t border-gray-300 pt-8 flex justify-between flex-wrap gap-4 text-[14px] text-gray-600">
        <p>Completed as an Honors contract for IS 482 Applied Data Science, University of Nevada, Reno.</p>
        <Link href="/#work" className="underline hover:text-[#e68bbe] transition">
          ← Back to all work
        </Link>
      </div>
    </main>
  )
}
