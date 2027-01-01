import type { Metadata } from "next";
import Link from "next/link";
import AppMark from "@/components/ui/AppMark";
import Reveal from "@/components/ui/Reveal";
import { CONTACT } from "@/lib/contact";
import { IconArrowLeft, IconMail } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "No Trouble Case Study | Garrett Young",
  description: "How I built a tool that reads a customer's message and suggests the right troubleshooting steps, and why I threw out the first version.",
};

// Every number here comes from the app's repo (eymerin/no-trouble: ROADMAP.md, and the test in
// src/lib/matchMessage.test.ts). Recheck them there before changing one.

const FACTS = [
  { value: "30", label: "guided workflows, from sign-in to slow databases" },
  { value: "82 of 87", label: "test problems matched to the right workflow first" },
  { value: "0", label: "customer messages sent off the page" },
];

// Each version on the messages named. The last two are different sets, both unseen.
const SCORES = [
  { name: "First version, on messages I tuned it with", right: 55, of: 58 },
  { name: "First version, on new messages", right: 32, of: 58, low: true },
  { name: "Second version, on new messages", right: 82, of: 87 },
];

const STEPS = [
  { title: "Write the test before trusting the tool", body: "I had AI helpers write support messages, each labeled with the right answer. Half were for tuning. Half stayed closed." },
  { title: "Open the closed half", body: "My hand-written phrases scored 95% on the messages I’d tuned with and 55% on the rest. I had taught it the test." },
  { title: "Replace it, then test once", body: "The second version learns from 868 example messages instead. I scored it a single time, on a new set of 107 it had never seen." },
];

const DECISIONS = [
  {
    tradeoff: "Privacy vs. range",
    title: "The message stays on the page",
    body: "A large AI service would handle odder wording. It would also mean sending customers’ emails to another company and paying for each one. The small model is a 54 KB download that loads only when you open the box.",
  },
  {
    tradeoff: "Speed vs. control",
    title: "It suggests, the agent decides",
    body: "You get up to three workflows, each with the sentence that points to it. A wrong guess takes one glance to spot.",
  },
  {
    tradeoff: "Coverage vs. trust",
    title: "No match is a real answer",
    body: "A refund request isn’t a fault. The test set included 20 messages like that, and it stayed quiet on 18.",
  },
  {
    tradeoff: "Early answers vs. noise",
    title: "Insights wait for ten sessions",
    body: "Which workflow gets escalated most? With three sessions, that’s luck. The page says how many more it needs instead of drawing a chart.",
  },
];

const FOUND = [
  {
    how: "pressing the browser’s own button instead of mine",
    title: "Back closed the app",
    body: "The browser’s Back button left the site in the middle of a ticket. Now it moves between pages and leaves the ticket open.",
  },
  {
    how: "testing in a browser that refuses every save",
    title: "Full storage broke saving",
    body: "Sessions are saved in the browser, and a full one throws an error. Now the session carries on, with a warning that it isn’t being saved.",
  },
  {
    how: "measuring every button’s contrast",
    title: "Buttons got harder to read",
    body: "Pointing at a main button made it lighter, and its white label fell just under the 4.5 to 1 minimum. Now it gets darker.",
  },
];

const OPEN = [
  "AI wrote both the examples and the test messages. Real customers will be harder, and I don’t have real messages to measure with.",
  "No support team has used it yet, so I can’t say that it saves time.",
  "Everything stays in one browser. Sharing workflows with a team needs accounts and a server.",
  "It doesn’t connect to ticketing tools. You copy the report across yourself.",
];

const label = "text-sm font-semibold tracking-[0.08em] uppercase mb-4 text-site-accent";
const heading = "font-display font-semibold text-3xl sm:text-4xl tracking-tight leading-tight text-site-ink";
const wrap = "max-w-6xl mx-auto px-6 sm:px-8 py-16 sm:py-24";

export default function NoTroubleCaseStudy() {
  return (
    <div data-theme="nt" className="theme-nt">
      <section data-deep-hero className="bg-site-deep text-site-ondeep">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-8 pb-16 sm:pb-20">
          <Link href="/work/no-trouble" className="inline-flex items-center gap-2 text-sm text-site-deepsub hover:text-site-ondeep transition-colors mb-10">
            <IconArrowLeft size={16} /> No Trouble at a glance
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <AppMark slug="no-trouble" size={56} />
            <p className="text-[13px] uppercase tracking-[0.16em] text-site-deepsub">No Trouble case study</p>
          </div>
          <h1 className="font-display font-bold text-4xl sm:text-6xl leading-[1.06] tracking-[-0.03em] max-w-[860px]">
            It scored 95%. <span className="text-site-deepaccent">I threw it out.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl leading-relaxed text-site-deepsub max-w-[640px]">
            No Trouble walks support agents through a problem one question at a time. I wanted it to read the customer’s message and pick the right starting point. This is how I found out my first try didn’t work.
          </p>
          <dl className="mt-10 grid sm:grid-cols-3 gap-6 py-6 border-y border-site-deepline max-w-[820px]">
            {FACTS.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end gap-2">
                <dt className="text-[15px] leading-snug">{f.label}</dt>
                <dd className="font-display font-bold text-4xl leading-none text-site-deepaccent">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`${wrap} grid md:grid-cols-2 gap-10 md:gap-16`}>
        <Reveal>
          <p className={label}>The problem</p>
          <h2 className={`${heading} mb-5`}>Customers don’t use the workflow’s name.</h2>
          <p className="text-lg leading-relaxed text-site-secondary">
            They write “our invoices keep ending up in junk,” not “spam deliverability.” Search needs the agent to translate first, and a new agent can’t. Given whole test messages, the search box put the right workflow first for 6 of 87.
          </p>
        </Reveal>
        <Reveal delay={120} className="rounded-[20px] bg-site-tint p-8 sm:p-10 flex flex-col justify-center">
          <p className={label}>The rule</p>
          <p className="font-display font-semibold text-2xl sm:text-3xl leading-snug text-site-ink">Only count the answers it couldn’t have learned.</p>
        </Reveal>
      </section>

      <section className="bg-site-raised border-y border-site-border">
        <div className={wrap}>
          <Reveal>
            <p className={label}>What the test showed</p>
            <h2 className={`${heading} mb-4`}>The right workflow, suggested first.</h2>
            <p className="text-lg leading-relaxed text-site-secondary max-w-[640px] mb-10">The first version looked finished until it met messages I hadn’t tuned it with.</p>
          </Reveal>
          <Reveal as="div" className="rounded-[20px] bg-site-surface border border-site-border p-6 sm:p-9">
            <ul className="grid gap-7">
              {SCORES.map((s) => (
                <li key={s.name}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mb-2">
                    <span className="text-base text-site-ink">{s.name}</span>
                    <span className="text-base text-site-secondary"><strong className="font-display font-bold text-xl text-site-ink">{Math.round((s.right / s.of) * 100)}%</strong> ({s.right} of {s.of})</span>
                  </div>
                  <div aria-hidden="true" className="h-3 rounded-full bg-site-tint overflow-hidden">
                    <div className={`h-full rounded-full ${s.low ? "bg-site-muted" : "bg-site-action"}`} style={{ width: `${(s.right / s.of) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-[15px] leading-relaxed text-site-secondary">The two sets of new messages are different, so the gap between the versions is approximate. The second version also had the right workflow in its top three for 85 of 87.</p>
          </Reveal>
        </div>
      </section>

      <section className={wrap}>
        <Reveal>
          <p className={label}>How I tested it</p>
          <h2 className={`${heading} mb-12`}>Keep some messages closed.</h2>
        </Reveal>
        <ol className="grid md:grid-cols-3 gap-10 md:gap-8">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100} className="flex gap-4">
              <span className="w-9 h-9 shrink-0 rounded-full bg-site-tint text-site-tintink text-[19px] font-display font-bold flex items-center justify-center">{i + 1}</span>
              <div>
                <h3 className="font-display font-semibold text-xl text-site-ink mb-2">{s.title}</h3>
                <p className="text-base leading-relaxed text-site-secondary">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="bg-site-raised border-y border-site-border">
        <div className={wrap}>
          <Reveal>
            <p className={label}>Key decisions</p>
            <h2 className={`${heading} mb-12`}>What I chose, and what it cost.</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6">
            {DECISIONS.map((d) => (
              <Reveal key={d.title} className="rounded-[20px] bg-site-surface border border-site-border p-7 flex flex-col gap-4">
                <p className="self-start text-[13px] font-medium px-3 py-1 rounded-full bg-site-tint text-site-tintink">{d.tradeoff}</p>
                <h3 className="font-display font-semibold text-xl leading-snug text-site-ink">{d.title}</h3>
                <p className="text-base leading-relaxed text-site-secondary">{d.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={wrap}>
        <Reveal>
          <p className={label}>What else I got wrong</p>
          <h2 className={`${heading} mb-12`}>Three problems I found by checking.</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-10">
          {FOUND.map((f, i) => (
            <Reveal key={f.title} delay={i * 100} className="pt-6 border-t-2 border-site-accent">
              <h3 className="font-display font-semibold text-[22px] leading-snug text-site-ink mb-3">{f.title}</h3>
              <p className="text-base leading-relaxed text-site-secondary mb-4">{f.body}</p>
              <p className="text-[15px] leading-snug text-site-ink"><span className="font-semibold">Found by: </span>{f.how}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 sm:px-8 pb-20 sm:pb-24">
        <Reveal className="rounded-[24px] border border-site-border bg-site-surface p-8 sm:p-12 grid md:grid-cols-[1fr_1.4fr] gap-10">
          <div>
            <p className={label}>Not done yet</p>
            <h2 className="font-display font-semibold text-3xl tracking-tight leading-tight text-site-ink">What these numbers don’t prove.</h2>
          </div>
          <ul className="flex flex-col gap-4 list-disc pl-5 marker:text-site-accent">
            {OPEN.map((o) => <li key={o} className="text-base leading-relaxed text-site-lead pl-1">{o}</li>)}
          </ul>
        </Reveal>
      </section>

      <section className="border-t border-site-border">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-14 flex flex-wrap items-center justify-between gap-8">
          <a href="https://no-trouble.vercel.app" target="_blank" rel="noopener noreferrer" className="font-semibold text-site-accent underline underline-offset-4">Try No Trouble with a message of your own</a>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 px-6 py-[11px] rounded-md border border-site-strong text-site-ink text-[19px] font-medium hover:border-site-accent hover:text-site-accent transition-colors">
            <IconMail /> Talk to me about No Trouble
          </a>
        </div>
      </section>
    </div>
  );
}
