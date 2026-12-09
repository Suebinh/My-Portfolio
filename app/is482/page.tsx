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
    "In a guided IS 482 project based on published research, I tested whether TV viewership could explain and predict U.S. presidential election results. I built and compared classification trees in RapidMiner for ten shows, scored each with leave-one-out validation, and then used the tree for Statistician Grandmas, trained only on the 39 \"safe\" states, to forecast the 10 swing states of 2012. It called 8 of 10 correctly. For my honors contract, I turned that analysis into this case study to practice explaining technical work in business terms.",
}

// Quick-scan facts shown as a row under the title.
const facts = [
  { label: "Course", value: "IS 482 · Applied Data Science" },
  { label: "Method", value: "Classification trees (Gini, depth 2)" },
  { label: "Tools", value: "RapidMiner (AI Studio) · Excel" },
  { label: "Term", value: "Fall 2026" },
]

const problem = {
  context:
    "Campaigns, advertisers, and media buyers often have to make decisions about a market before the results are in. Polls are slow and expensive, but viewership data already exists. The project builds on research by Barfar & Padmanabhan (2015, Big Data), which asked whether what people watch carries a signal about how they vote. If it does, viewership could act as an early, low-cost indicator in the places where the outcome is most uncertain.",
  question:
    "Can TV viewership explain how states voted in 2012, and could it have forecast the swing states before the election?",
}

const data = {
  source: "Course dataset: simulated viewership for 10 fictional TV shows, modeled on the paper's Nielsen-based measures",
  size: "50 states + D.C., with 2 watch measures per show",
  target: "2012 presidential winner by state (Democrat / Republican)",
  measures:
    "Each show has two state-level watch measures: MPV (minutes watched per voter) and POF (percentage of fans). The paper built these by aggregating person-level Nielsen viewing data up to the state, so the predictors are at the same level as the election outcome they're predicting.",
  prep:
    "Excluded Vermont and Alaska because of data-quality concerns, which left 49 states. For the forecast, the states were split into 39 \"safe\" states, whose outcome could be assumed before the election, and 10 swing states (CO, FL, IA, NV, NH, NC, OH, VA, WI, PA).",
}

const method = {
  why:
    "A classification tree turns data into a plain if/then rule that a non-technical stakeholder can read and act on. Limiting the depth to two means each tree makes exactly one split, so every model can be explained in one sentence and the ten shows can be compared head-to-head.",
  // What YOU did, step by step.
  steps: [
    "Explanation (49 states): modified the RapidMiner \"Explanation\" process from lecture 10 times, once per show, each using only that show's MPV and POF (Gini index, maximal depth 2).",
    "Recorded each tree's leave-one-out accuracy, where every state is predicted by a model that never saw it, and ranked the shows in Excel.",
    "Interpreted the Statistician Grandmas and Keeping Up with Grandpas trees in plain language, including each split's cutoff and confidence.",
    "Re-ran all 10 trees on only the 39 safe states and benchmarked the two accuracy tables side by side.",
    "Prediction: modified the \"Prediction\" process to train the Statistician Grandmas tree on the safe states, forecast the 10 swing states, and check the calls against the actual 2012 results.",
  ],
}

// Headline numbers.
const metrics = [
  { value: "81.6%", label: "Best accuracy · 49 states" },
  { value: "8 of 10", label: "Shows improved on safe states" },
  { value: "8 / 10", label: "Swing states called" },
]

const findings = [
  "A single show explained most of the map. Statistician Grandmas and Grunkle Stan each classified 81.6% of the 49 states correctly, while The Real Grandmas and Mahna Mahna were barely better than a coin flip at 53.1%.",
  "Statistician Grandmas, in plain English: if a state watched more than 11.131 minutes per voter, we're 82.14% confident it voted Democrat. At or below that, we're 85.71% confident it voted Republican.",
  "Keeping Up with Grandpas works in the opposite direction: if more than 7.16% of a state are fans, we're 94.4% confident it voted Republican. At or below that, we're 80.6% confident it voted Democrat.",
  "Safe states are easier to read. 8 of the 10 shows scored higher on the 39 safe states than on all 49, because media tastes differ more clearly between safe Republican and safe Democrat states. The swing states blur that line.",
  "Trees are unstable. On the safe states, the Statistician Grandmas tree kept the same split and cutoff, but the Keeping Up with Grandpas tree changed its structure. Removing ten rows was enough to redraw a model.",
  "The forecast held up. Trained only on safe states, the Statistician Grandmas tree called 8 of 10 swing states correctly. It missed Nevada and Wisconsin, calling both Republican when they went Democrat.",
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
  "Train on what you know, then predict what you don't. Training on safe states and validating with leave-one-out mirrors how a business should test a model before trusting it with a real decision.",
  "Simple, explainable models earn trust. A one-split tree fits in one sentence, which makes it far easier for a stakeholder to act on than a black box.",
  "Watch for false discoveries. With many shows and few states, some shows will line up with the results by luck. The original research checked for this by shuffling the election outcomes and re-running the models, and that kind of check belongs in any real deployment.",
  "Know the limits. This is 49 data points of simulated data, the trees changed when the data did, and viewership is correlated with voting rather than causing it. It works best as an early indicator alongside other evidence.",
]

const reflection =
  "The biggest lesson for me was the difference between explaining and predicting. A show can describe the map after the fact and still be the wrong choice for a forecast, which is why the safe-state benchmark mattered. Seeing the Keeping Up with Grandpas tree restructure itself after ten states were removed made model instability click in a way a lecture couldn't. For my honors contract, the challenge was translating RapidMiner output into language a hiring manager would care about: what the question was, what the model found, and what a business should actually do with it. With more time, I'd compare these one-split trees against deeper trees and ensemble methods like random forests on the same swing states."

// Leave href as "" to hide a button.
const deliverables = [
  { label: "Full report (PDF)", href: "" },
  { label: "Slides", href: "" },
]

// Other IS 482 mini-projects, shown as smaller cards near the bottom.
const moreProjects = [
  {
    title: "Does drilling slow down with depth?",
    method: "Linear regression · SAS",
    summary:
      "Adapted the SAS regression template from lecture to model the time to dry-drill 5 feet of rock against the depth where drilling begins (17 trials). The fitted model is E(Time) = 4.79 + 0.014 × Depth. The slope's t-value of 5.05 gives p < 0.05, so time and depth are linearly related. Because the depth data includes zero, the intercept is meaningful: drilling 5 feet at the surface takes about 4.79 minutes on average.",
    takeaway:
      "Each additional 100 feet of starting depth adds about 1.4 minutes per 5 feet drilled, so time and cost estimates for deeper holes should scale up accordingly.",
  },
  {
    title: "Is there gender bias in hiring?",
    method: "Logistic regression · SAS",
    summary:
      "Investigated an equal-rights group's claim using hiring outcomes for 28 applicants, modeling the probability of being hired from education, experience, and gender. The likelihood-ratio test rejected the global null (p < 0.05), so the model is useful overall. Individually, experience (p = 0.034) and gender (p = 0.031) were significant at α = 0.05, while years of higher education (p = 0.055) was not.",
    takeaway:
      "After accounting for experience and education, gender still mattered in who got hired, which supports the group's concern. With only 28 applicants, the firm should audit a larger sample before drawing firm conclusions.",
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
        <p className="text-[14px] uppercase tracking-widest mb-4">Case Study · IS 482 Honors Contract</p>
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
          <Eyebrow>The watch measures</Eyebrow>
          <p className="text-[17px] leading-relaxed">{data.measures}</p>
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
          <Eyebrow>What I did</Eyebrow>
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
        <p>Completed as an Honors contract for IS 482 Applied Data Science, University of Nevada, Reno. Project design and dataset from the course, based on Barfar &amp; Padmanabhan (2015), &ldquo;Does Television Viewership Predict Presidential Election Outcomes?&rdquo; <em>Big Data</em>, 3(3).</p>
        <Link href="/#work" className="underline hover:text-[#e68bbe] transition">
          ← Back to all work
        </Link>
      </div>
    </main>
  )
}
