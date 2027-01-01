import type { Metadata } from "next";
import Link from "next/link";
import AppMark from "@/components/ui/AppMark";
import { CONTACT } from "@/lib/contact";
import HubDayDemo from "@/components/demos/HubDayDemo";
import HubOnceDemo from "@/components/demos/HubOnceDemo";
import HubRewardDemo from "@/components/demos/HubRewardDemo";
import HubSharingDemo from "@/components/demos/HubSharingDemo";

export const metadata: Metadata = {
  title: "Hub Case Study | Garrett Young",
  description: "A PM case study: Hub, one screen that gathers the day from four other apps and shows what to do next.",
};

// Same sections, in the same order, as FreshPrep and MakePerfect. See docs/case-studies/README.md.
// Product facts come from the Hub's repo (docs/data-map.md, app/src/lib/today.ts, supabase/migrations). Recheck them there before changing one.

/* ── Primitives ─────────────────────────────────────────────── */

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs text-site-accent font-semibold uppercase tracking-widest mb-2">
      {children}
    </p>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-2xl font-bold text-site-ink mb-5 leading-snug">{children}</h2>;
}

function Divider() {
  return <div className="border-t border-site-border my-16" />;
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-site-surface border border-site-border rounded-xl p-5 ${className}`}>
      {children}
    </div>
  );
}

function DemoSection({
  subtitle, title, problem, insight, children,
}: {
  subtitle?: string; title: string; problem: string; insight: string; children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="lg:sticky lg:top-24">
        {subtitle && (
          <p className="text-xs text-site-accent font-semibold uppercase tracking-widest mb-2">{subtitle}</p>
        )}
        <h3 className="text-lg font-bold text-site-ink mb-5">{title}</h3>
        <div className="space-y-4">
          <div className="border-l-2 border-site-border pl-4">
            <p className="text-xs text-site-muted uppercase tracking-wider font-medium mb-1">The problem</p>
            <p className="text-sm text-site-secondary leading-relaxed">{problem}</p>
          </div>
          <div className="border-l-2 border-site-accent pl-4">
            <p className="text-xs text-site-muted uppercase tracking-wider font-medium mb-1">The decision</p>
            <p className="text-sm text-site-secondary leading-relaxed">{insight}</p>
          </div>
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
}

/* ── Nav ────────────────────────────────────────────────────── */

const NAV_LINKS = [
  { href: "#problem",       label: "Problem"       },
  { href: "#market",        label: "Market"        },
  { href: "#insight",       label: "Insight"       },
  { href: "#business-case", label: "Business Case" },
  { href: "#demos",         label: "Demos"         },
  { href: "#decisions",     label: "Decisions"     },
  { href: "#scope",         label: "Scope"         },
  { href: "#metrics",       label: "Metrics"       },
  { href: "#next",          label: "What's Next"   },
];

/* ── Page ───────────────────────────────────────────────────── */

export default function HubCaseStudy() {
  return (
    <div data-theme="hb" className="theme-hb bg-site-bg min-h-screen">

      {/* ── HERO: the Home hero's roles, in this app's colors ── */}
      <section data-deep-hero className="bg-site-deep text-site-ondeep">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-14 sm:pb-16">
          <Link href="/projects" className="text-sm text-site-deepsub hover:text-site-ondeep transition-colors">
            Back to projects
          </Link>

          <p className="mt-10 text-[13px] uppercase tracking-[0.16em] text-site-deepsub mb-5">PM Case Study</p>
          <div className="flex items-center gap-4 mb-6">
            <AppMark slug="hub" size={56} />
            <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.025em]">Hub</h1>
          </div>

          <p className="text-lg sm:text-xl leading-relaxed max-w-2xl mb-3">
            One screen for the workouts, meals, practice and habits that live in four other apps. It shows what&apos;s next, then opens the right app to do it.
          </p>
          <p className="font-display font-semibold text-lg sm:text-xl leading-snug text-site-deepaccent max-w-2xl mb-2">
            Your whole day, from every app, in one list.
          </p>
          <p className="text-[15px] text-site-deepsub max-w-xl">
            Built solo as a working Android and web app. It connects Brobot, FreshPrep, MakePerfect and Recipe Swipe with one sign-in.
          </p>

          <div className="grid grid-cols-3 gap-3 mt-9 mb-4 max-w-xl">
            {[
              { value: "71%", label: "of U.S. adults have used a health-related app", source: "Reach3 Insights, 2025" },
              { value: "57%", label: "own a wearable or other connected health device", source: "Rock Health, 2025" },
              { value: "74%", label: "worry about how their wearable handles personal data", source: "Clutch, 2026" },
            ].map(item => (
              <div key={item.value} className="border border-site-deepline rounded-xl px-3 py-3">
                <p className="font-display text-xl sm:text-2xl font-bold text-site-deepaccent mb-0.5">{item.value}</p>
                <p className="text-xs text-site-ondeep leading-snug mb-1">{item.label}</p>
                <p className="text-xs text-site-deepsub">{item.source}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-site-deepsub max-w-xl mb-8">Each app gets better at its own part of the day. None of them shows the day.</p>

          <a href="#demos" className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-site-deepbtn text-site-ondeepbtn text-[19px] font-bold hover:brightness-110 transition">
            Jump to interactive demos
          </a>
        </div>
      </section>


      {/* Sticky nav */}
      <nav className="sticky top-16 z-40 bg-site-bg/90 backdrop-blur border-b border-site-border">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-1 overflow-x-auto py-2 scrollbar-hide">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-site-muted hover:text-site-ink whitespace-nowrap px-3 py-1.5 rounded-full hover:bg-site-surface transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <article className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">


        {/* ── PROBLEM ── */}
        <section id="problem" className="mb-16">
          <Label>The Problem</Label>
          <SectionHeading>Each app knows one part of the day.</SectionHeading>

          <p className="text-site-muted leading-relaxed mb-2 max-w-2xl">
            A workout app knows about workouts. A meal app knows about meals. Both can be excellent, and you still have to open each one to find out what&apos;s left today.
          </p>
          <p className="text-site-muted text-sm mb-8 max-w-xl">
            The more good apps you use, the more the planning falls back on you.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {[
              { title: "Checking is a chore", body: "Finding out what's left means opening three apps and holding the answers in your head." },
              { title: "Nothing decides what's next", body: "Every app says its own thing is due. None of them knows that dinner comes after the workout." },
              { title: "Progress is in pieces", body: "A good week can be five workouts, ten meals and four practice sessions, in three different charts." },
              { title: "The same thing shows up twice", body: "A habit in one app and a reminder in another are one thing to do, with two boxes to tick." },
            ].map(item => (
              <Card key={item.title}>
                <h3 className="text-sm font-semibold text-site-ink mb-1.5">{item.title}</h3>
                <p className="text-sm text-site-muted leading-relaxed">{item.body}</p>
              </Card>
            ))}
          </div>

          <div className="bg-site-surface border border-site-border rounded-xl overflow-hidden">
            <div className="px-4 py-2.5 bg-site-tint">
              <p className="text-xs font-semibold text-site-muted uppercase tracking-wider">Why existing tools don&apos;t solve this</p>
            </div>
            <div className="divide-y divide-site-border">
              {[
                ["Single-purpose apps", "Great at their own job. They have no idea what else is on your plate."],
                ["Health Connect and Apple Health", "Gather readings such as steps, sleep and workouts. They hold the data and don't plan the day."],
                ["Personal tracking dashboards", "Look back. Exist finds trends and links between your habits, for $6.99 a month."],
                ["To-do lists", "Hold anything you type in. They don't know you already did it in another app."],
              ].map(([tool, gap]) => (
                <div key={tool} className="px-4 py-3 flex flex-col sm:flex-row sm:gap-4">
                  <p className="text-sm font-medium text-site-secondary sm:w-56 sm:shrink-0 mb-0.5 sm:mb-0">{tool}</p>
                  <p className="text-sm text-site-muted">{gap}</p>
                </div>
              ))}
              <div className="px-4 py-3 flex flex-col sm:flex-row sm:gap-4 bg-site-accent/5">
                <p className="text-sm font-semibold text-site-accent sm:w-56 sm:shrink-0 mb-0.5 sm:mb-0">Hub</p>
                <p className="text-sm text-site-secondary">Puts every app&apos;s plan for today in one list, in time order. Each thing appears once, ticks itself when the app reports it, and opens the app that does it.</p>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* ── MARKET ── */}
        <section id="market" className="mb-16">
          <Label>The Opportunity</Label>
          <SectionHeading>Plenty of apps collect the past. Few help with today.</SectionHeading>

          <p className="text-site-muted leading-relaxed mb-6 max-w-2xl">
            Apps can share data more easily than ever. Most of what gets built on top is a chart of last month. The question people ask in the morning is simpler: what&apos;s left, and what&apos;s first?
          </p>

          <div className="bg-site-surface border border-site-border rounded-xl px-5 py-5 mb-8">
            <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-3">Market Context</p>
            <p className="text-sm text-site-muted leading-relaxed max-w-2xl">
              In a survey of 1,043 U.S. adults, 71% had used a health-related app and 64% a health device (Reach3 Insights, December 2025). Rock Health&apos;s 2025 survey of 8,000 adults found 57% own a wearable or connected device. Sharing makes people careful: 74% in a Clutch survey worried about how their wearable handles personal data (2026).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {[
              { title: "The data already exists", body: "Each app records what was planned and what got done. Nobody has to enter anything twice." },
              { title: "Looking back is well covered", body: "Trends and correlations have good products. A shared plan for today mostly doesn't." },
              { title: "Trust decides who connects", body: "People will share if they can see what's shared. “Connect everything” asks for too much." },
            ].map(item => (
              <Card key={item.title}>
                <h3 className="text-sm font-semibold text-site-ink mb-2">{item.title}</h3>
                <p className="text-sm text-site-muted leading-relaxed">{item.body}</p>
              </Card>
            ))}
          </div>

          {/* Gap validation */}
          <div className="bg-site-surface border border-site-border rounded-xl px-5 py-5 mb-8">
            <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-4">How I validated the gap</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="border-l-2 border-site-border pl-4">
                <p className="text-xs text-site-muted uppercase tracking-wider font-medium mb-1">Personal experience</p>
                <p className="text-sm text-site-muted leading-relaxed">I use these apps myself. Finding out what was left in a day meant opening three of them, and the best one still couldn&apos;t tell me about the other two.</p>
              </div>
              <div className="border-l-2 border-site-accent pl-4">
                <p className="text-xs text-site-muted uppercase tracking-wider font-medium mb-1">Competitive analysis</p>
                <p className="text-sm text-site-muted leading-relaxed">Read the product pages for Exist, Health Connect, Apple Health and the Google Health app. All of them bring data together. None of the pages I read described one list of what&apos;s left today across apps, or rewards that span them.</p>
              </div>
            </div>
            <p className="text-xs text-site-muted mt-4 pt-4 border-t border-site-border">Finding: combining data is solved. The opening is turning it into the next thing to do.</p>
          </div>

          {/* Target user */}
          <div className="bg-site-tint rounded-2xl px-5 sm:px-7 py-8 mb-8 border border-site-accent/20">
            <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-3">Initial target user</p>
            <h3 className="text-lg font-bold text-site-ink mb-3">
              People who already use two or more self-improvement apps and have lost sight of the whole day.
            </h3>
            <p className="text-sm text-site-secondary max-w-xl leading-relaxed mb-5">
              Not athletes studying their recovery scores. Not someone looking for a first habit app. Someone who likes the apps they have and is tired of checking them.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: "Already committed", detail: "They have the routines. What they need is one place to see them." },
                { label: "Short on attention", detail: "They check between other things, so the answer has to fit on one screen." },
                { label: "Careful with data", detail: "They want to know what crosses over, and how to stop it." },
              ].map(item => (
                <div key={item.label} className="bg-site-surface/60 rounded-lg px-3 py-2.5">
                  <p className="text-xs font-semibold text-site-accent mb-0.5">{item.label}</p>
                  <p className="text-xs text-site-muted leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

        </section>

        <Divider />

        {/* ── INSIGHT ── */}
        <section id="insight" className="mb-16">
          <Label>The Insight</Label>

          <div className="bg-site-tint rounded-2xl px-5 sm:px-7 py-9 mb-8 border border-site-accent/20">
            <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-4">The realization that shaped every design decision</p>
            <h2 className="text-2xl font-bold text-site-ink leading-snug mb-4">
              &ldquo;The Hub tracks. The apps act.&rdquo;
            </h2>
            <p className="text-sm text-site-secondary max-w-xl leading-relaxed">
              It was tempting to rebuild a small workout player and a small meal planner inside the Hub. Each would have been worse than the app beside it. So the Hub answers one question, what&apos;s next, and hands you to the app that does that job best.
            </p>
          </div>

          <div className="bg-site-tint rounded-2xl px-5 sm:px-7 py-8 mb-8 border border-site-accent/10">
            <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-3">The harder problem</p>
            <p className="text-lg font-bold text-site-ink leading-snug mb-3">
              Connecting apps makes each one more useful, and a leak more serious.
            </p>
            <p className="text-sm text-site-muted max-w-xl leading-relaxed">
              A list of meals says little by itself. Add workouts, mood and weight, and it describes a person. So each app sends a short, fixed list of facts, and everything else stays where it was written.
            </p>
          </div>

          <p className="text-xs text-site-accent font-semibold uppercase tracking-widest mb-5">How that shaped the strategy</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: "One list, in order", body: "Workouts, meals, reminders, habits and practice sit in time order, with the next thing on top." },
              { title: "Short, fixed messages", body: "Apps send what happened: workout done, meal eaten. The Hub turns away anything that isn't on the list." },
              { title: "Every app still works alone", body: "Each keeps its own data and runs offline. Disconnect one and the rest carry on." },
            ].map(item => (
              <Card key={item.title}>
                <h3 className="text-sm font-semibold text-site-ink mb-2">{item.title}</h3>
                <p className="text-sm text-site-muted leading-relaxed">{item.body}</p>
              </Card>
            ))}
          </div>
        </section>

        <Divider />

        {/* ── BUSINESS CASE ── */}
        <section id="business-case" className="mb-16">
          <Label>Business Case</Label>
          <SectionHeading>The design centers on one metric: people using two or more of the apps each week.</SectionHeading>

          <p className="text-site-muted leading-relaxed mb-4 max-w-2xl">
            Health and fitness apps lose most people quickly. About 7% are still around 30 days after installing (Adjust, 2023). An app that only matters once a day is easy to forget.
          </p>

          <p className="text-site-muted leading-relaxed mb-8 max-w-2xl">
            A shared Today changes that. Opening it for a workout also shows dinner and guitar practice, so each app brings people back to the others. If that works, it shows up as people who use more than one.
          </p>

          {/* Visual 1 — Modeled Impact */}
          <div className="bg-site-tint rounded-2xl px-5 sm:px-7 py-8 mb-8 border border-site-accent/20">
            <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-1">Modeled Impact</p>
            <p className="text-xs text-site-muted italic mb-5">Illustrative model only. Improvement rate assumed, not measured. Baseline from Adjust, 2023.</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {[
                { value: "7%", label: "Day-30 retention baseline", note: "Adjust average for health and fitness apps (2023)" },
                { value: "+3pp", label: "Modeled improvement", note: "Assumed, for people with two or more apps connected" },
                { value: "30 more", label: "People still active per 1,000 installs", note: "At the modeled improvement rate, illustrative only" },
              ].map(item => (
                <div key={item.label} className="bg-site-surface/60 rounded-xl px-4 py-4">
                  <p className="text-2xl font-bold text-site-accent mb-1">{item.value}</p>
                  <p className="text-xs font-medium text-site-secondary mb-1">{item.label}</p>
                  <p className="text-xs text-site-muted leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-site-border pt-5">
              <p className="text-xs text-site-muted leading-relaxed max-w-2xl">
                The cost side stays small. Each app sends short text records, and there&apos;s no AI anywhere in the Hub, so one more day of someone&apos;s data costs very little to hold.
              </p>
            </div>
          </div>

          {/* Visual 2 — Product to Metric Mapping */}
          <p className="text-xs text-site-accent font-semibold uppercase tracking-widest mb-4">How product decisions connect to metrics</p>
          <div className="overflow-hidden rounded-xl border border-site-border">
            <div className="grid grid-cols-3 gap-3 sm:gap-4 bg-site-tint px-4 py-2.5">
              <p className="text-xs font-semibold text-site-muted uppercase tracking-wider">Product Decision</p>
              <p className="text-xs font-semibold text-site-muted uppercase tracking-wider">Metric Affected</p>
              <p className="text-xs font-semibold text-site-muted uppercase tracking-wider">Business Value</p>
            </div>
            <div className="divide-y divide-site-border">
              {[
                { decision: "One list with the next thing on top", metric: "Days opened per week", value: "A reason to look on days when one app alone has nothing to say." },
                { decision: "Rows that open the right app", metric: "People using two or more apps", value: "Every app gets visits from the others." },
                { decision: "One sign-in for the whole set", metric: "Second app connected", value: "The step most likely to lose people takes no typing." },
                { decision: "Rewards across apps", metric: "Weeks with a goal met", value: "Something to work toward that no single app could offer." },
              ].map(row => (
                <div key={row.decision} className="grid grid-cols-3 gap-3 sm:gap-4 px-4 py-3.5">
                  <p className="text-sm font-medium text-site-secondary">{row.decision}</p>
                  <p className="text-sm text-site-muted">{row.metric}</p>
                  <p className="text-sm text-site-muted leading-relaxed">{row.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Divider />

        {/* ── DEMOS ── */}
        <section id="demos" className="mb-16">
          <Label>Interactive Demos</Label>
          <SectionHeading>Interactive demos of the highest-leverage product decisions behind Hub.</SectionHeading>
          <div className="space-y-1 text-sm text-site-muted mb-12 max-w-xl">
            <p>Each one follows the real app&apos;s rules, with made-up names and numbers. Nothing you tap leaves this page.</p>
          </div>

          <div className="space-y-24">
            <DemoSection
              subtitle="Today Design"
              title="One day from four places"
              problem="Three apps each say something is due. You still have to work out what comes first, and a habit that is in two apps looks like two jobs."
              insight="One list in time order, with each thing once. Next is whatever's coming up, or the latest thing you missed. Tapping a row opens the app it belongs to. Try another time of day, or disconnect an app."
            >
              <HubDayDemo />
            </DemoSection>

            <DemoSection
              subtitle="Privacy Design"
              title="Choose what crosses over"
              problem="Connecting an app usually means agreeing to share everything in it. People either say yes without looking, or say no."
              insight="Each app has a short list of things it may send, and the Hub accepts nothing else. Chats, notes and shopping lists stay put. Any app can be switched off without breaking it."
            >
              <HubSharingDemo />
            </DemoSection>

            <DemoSection
              subtitle="Motivation Design"
              title="Rewards that span apps"
              problem="“Takeout after five days on track” is a deal people already make with themselves. No app could keep it, because the meals are in one place and the plan is in your head."
              insight="The Hub counts days using what the apps report. A day counts once it's over and mostly logged, so an empty day earns nothing. A miss never takes back what you've earned, and a reward waits until you use it."
            >
              <HubRewardDemo />
            </DemoSection>

            <DemoSection
              subtitle="Trust Design"
              title="Never counted twice"
              problem="Phones lose signal and apps get reinstalled, so the same workout can be sent more than once. One wrong total and people stop believing all of them."
              insight="Every event gets an ID worked out from what happened. Send it again and the ID matches, so the Hub knows it already has that one. Try to break the count."
            >
              <HubOnceDemo />
            </DemoSection>
          </div>
        </section>

        <Divider />

        {/* ── DECISIONS ── */}
        <section id="decisions" className="mb-16">
          <Label>Key Decisions</Label>
          <SectionHeading>What I chose and why.</SectionHeading>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {[
              { title: "Open the app, don't copy it", body: "A tap leaves the Hub. In return, people get the full workout player or meal planner, and there's only one of each to build and keep working.", tradeoff: "Focus vs. fewer taps" },
              { title: "Each thing once", body: "A Hub habit that also reminds you in Brobot is one row. Finish it in Brobot and the Hub marks it done by itself.", tradeoff: "Clarity vs. simple code" },
              { title: "One missed day is fine", body: "A single miss doesn't end a habit's run. Two scheduled misses in a row do. People who slip once should have a reason to come back tomorrow.", tradeoff: "Kindness vs. strictness" },
              { title: "Apps connect to the Hub, never to each other", body: "Send a recipe from Recipe Swipe and the Hub passes it to FreshPrep. Each app has one connection to look after, however many join.", tradeoff: "One hub vs. direct links" },
              { title: "Sign in once, without sharing the password", body: "The Hub gives each app a single-use code. Passing the password around would have been quicker, and the other apps have no need for it.", tradeoff: "Safety vs. build time" },
              { title: "Mood links wait three weeks", body: "Mood on workout days can be compared with other days, but only after 21 days of data. The screen says it shows a pattern and not a cause.", tradeoff: "Trust vs. early answers" },
              { title: "A lock that gives you a minute", body: "You can lock the Hub with a fingerprint or PIN. It waits a minute first, because checking a recipe and coming back shouldn't cost a fingerprint.", tradeoff: "Privacy vs. nuisance" },
              { title: "Weekly review uses each app's own targets", body: "Progress reads the targets already set in the other apps. There's no second place to set a goal, and no two numbers to disagree.", tradeoff: "One source vs. flexibility" },
            ].map(item => (
              <Card key={item.title}>
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <h3 className="text-sm font-semibold text-site-ink">{item.title}</h3>
                  <span className="text-xs text-site-tintink bg-site-tint px-2 py-0.5 rounded-full whitespace-nowrap shrink-0">{item.tradeoff}</span>
                </div>
                <p className="text-sm text-site-muted leading-relaxed">{item.body}</p>
              </Card>
            ))}
          </div>
        </section>

        <Divider />

        {/* ── SCOPE ── */}
        <section id="scope" className="mb-16">
          <Label>Scope & Evolution</Label>
          <SectionHeading>What shipped, what didn&apos;t, and what changed during build.</SectionHeading>

          {/* Shipped */}
          <div className="bg-site-surface border border-site-border rounded-xl overflow-hidden mb-6">
            <div className="px-4 py-2.5 bg-site-tint">
              <p className="text-xs font-semibold text-site-muted uppercase tracking-wider">Shipped</p>
            </div>
            <div className="divide-y divide-site-border">
              {[
                ["Today", "Everything left from every app in time order, calories left, and what's done."],
                ["Habits and weight", "Habits with the last seven days, and a weight trend that smooths out daily swings."],
                ["Progress and rewards", "A weekly review against each app's targets, and rewards earned across apps."],
                ["Connections", "One sign-in for the set, a list of what each app shares, and a switch to stop it."],
                ["Three home screen widgets", "Today, calories left, and habits with rewards, without opening the app."],
                ["Suite installer", "Install and update the other apps from inside the Hub."],
                ["Your data", "Export everything, or delete what the Hub holds."],
              ].map(([feature, reason]) => (
                <div key={feature} className="px-4 py-3 flex gap-4 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-site-action mt-2 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-site-secondary">{feature}</p>
                    <p className="text-xs text-site-muted mt-0.5">{reason}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What I chose not to build yet */}
          <div className="mb-10">
            <p className="text-xs text-site-muted uppercase tracking-wider font-medium mb-3">What I chose not to build yet</p>
            <p className="text-sm text-site-muted leading-relaxed mb-3 max-w-2xl">
              The first version had to be worth opening every day for one person with my four apps. Anything that only matters with more people or more apps had to wait.
            </p>
            <div className="bg-site-surface border border-site-border rounded-xl overflow-hidden">
              <div className="divide-y divide-site-border">
                {[
                  ["Apps made by other people", "Health Connect is the natural next source. My own apps came first, because I could change both sides while the format settled."],
                  ["An app store release", "I install it by hand on my phone. A store release needs account deletion switched on first. That's built, tested and waiting."],
                  ["An AI summary of the week", "The weekly review already says what happened in plain numbers. A summary would add cost and a chance of being wrong."],
                  ["Marking other apps' tasks done in the Hub", "It's quicker, and it means two apps can disagree about what happened. The app that owns the task keeps the record."],
                ].map(([item, reason]) => (
                  <div key={item} className="px-4 py-3 flex gap-4 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-site-strong mt-2 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-site-muted">{item}</p>
                      <p className="text-xs text-site-muted mt-0.5">{reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-xs text-site-muted mt-3 italic">One glance in the morning should be enough to know the plan.</p>
          </div>

          {/* What changed */}
          <p className="text-xs text-site-accent font-semibold uppercase tracking-widest mb-4">What changed during build</p>
          <div className="space-y-2">
            {[
              { shift: "Today was rebuilt around what's next", detail: "The first Today was a dashboard: a card for weight, a card for habits, a card for each app. It reported the day without helping with it. Now it's a list in time order with the next thing on top, and the connected apps have a page of their own." },
              { shift: "Signing in and syncing became automatic", detail: "The first version asked me to sign in to each app and then press Sync. A day on my own phone was enough to see that nobody would keep doing that. Now one sign-in covers the set, and apps send on their own." },
              { shift: "The five apps became a family", detail: "Each app was designed alone, and side by side they looked unrelated. They now share shapes, type and motion, and each keeps its own color and character." },
              { shift: "Explanations became tips", detail: "Helper text sat on every page forever. Most of it now shows on a first visit and then leaves." },
            ].map((item) => (
              <details key={item.shift} className="group bg-site-surface border border-site-border rounded-xl overflow-hidden">
                <summary className="flex gap-3 items-center px-4 py-3.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <h3 className="text-sm font-semibold text-site-ink flex-1">{item.shift}</h3>
                  <svg className="w-4 h-4 text-site-muted group-open:rotate-180 transition-transform shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-4 pb-4 pt-1">
                  <p className="text-sm text-site-muted leading-relaxed">{item.detail}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <Divider />

        {/* ── METRICS ── */}
        <section id="metrics" className="mb-16">
          <Label>Measuring Success</Label>
          <SectionHeading>What I&apos;d measure and why it matters.</SectionHeading>

          <p className="text-site-muted leading-relaxed mb-4 max-w-2xl">
            I&apos;m the only user so far, so there are no results to report. These are the numbers I&apos;d watch with a first group.
          </p>
          <p className="text-site-muted leading-relaxed mb-8 max-w-2xl">
            The hypothesis: people who see the whole day in one place will come back more often, and will keep using more than one of the apps.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {[
              { category: "Activation", metrics: [
                  { name: "Second app connected on day one", why: "With one app the Hub repeats what you know. The value starts at two." },
                  { name: "First row opened", why: "Shows that people use the list to act and don't just look at it." },
                ] },
              { category: "Engagement", metrics: [
                  { name: "People using two or more apps a week", why: "The main number. It's what a shared day should change." },
                  { name: "Days opened per week", why: "A plan for today is only useful if it's checked most days." },
                ] },
              { category: "Retention", metrics: [
                  { name: "Active after 30 days", why: "Health and fitness apps average about 7% (Adjust, 2023)." },
                  { name: "Habits resumed after a miss", why: "Tests whether forgiving one missed day brings people back." },
                ] },
              { category: "Trust signals", metrics: [
                  { name: "Apps switched off", why: "If people stop one app sharing, its list asks for too much or explains too little." },
                  { name: "Totals that disagree", why: "The Hub and the app should always match. This should be zero." },
                ] },
            ].map(group => (
              <Card key={group.category}>
                <p className="text-xs text-site-accent font-semibold uppercase tracking-wider mb-3">{group.category}</p>
                <div className="space-y-2.5">
                  {group.metrics.map(m => (
                    <div key={m.name}>
                      <p className="text-sm font-medium text-site-secondary">{m.name}</p>
                      <p className="text-xs text-site-muted leading-relaxed">{m.why}</p>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          {/* Revenue */}
          <div className="bg-site-surface border border-site-border rounded-xl overflow-hidden">
            <div className="px-4 py-2.5 bg-site-tint">
              <p className="text-xs font-semibold text-site-muted uppercase tracking-wider">Potential revenue paths</p>
            </div>
            <div className="divide-y divide-site-border">
              {[
                ["Free with the apps", "The Hub makes every app in the set more useful, so it works best as the reason to install a second one."],
                ["One subscription for the set", "One price for all the apps. Exist charges $6.99 a month for tracking alone, which gives a rough guide."],
                ["Connections for other developers", "The event format is documented and tested, so another app could join without changes to the Hub."],
              ].map(([model, note]) => (
                <div key={model} className="px-4 py-3 flex gap-4 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-site-accent/60 mt-2 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-site-secondary">{model}</p>
                    <p className="text-xs text-site-muted mt-0.5">{note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Divider />

        {/* ── WHAT'S NEXT ── */}
        <section id="next" className="mb-16">
          <Label>What&apos;s Next</Label>
          <SectionHeading>Next priorities and what building this taught me.</SectionHeading>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            {[
              { title: "A month of real use", priority: "High", body: "My own data first, then a few people who use at least two of the apps. Does the list change what they do?" },
              { title: "Health Connect", priority: "High", body: "Steps, sleep and workouts from apps I didn't build. It opens the Hub to people who only use one of mine." },
              { title: "Plan tomorrow tonight", priority: "Medium", body: "Show tomorrow's list in the evening, so a clash between a late workout and a long recipe shows up in time." },
            ].map(item => (
              <Card key={item.title}>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-sm font-semibold text-site-ink">{item.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    item.priority === "High"
                      ? "bg-site-tint text-site-tintink"
                      : "bg-site-slot text-site-muted"
                  }`}>
                    {item.priority}
                  </span>
                </div>
                <p className="text-sm text-site-muted leading-relaxed">{item.body}</p>
              </Card>
            ))}
          </div>

          <p className="text-xs text-site-accent font-semibold uppercase tracking-widest mb-5">What building this taught me</p>
          <div className="space-y-4 max-w-2xl">
            {[
              { title: "A hub earns its place by leaving things out", body: "Every connected app is a reason to add a feature. Sending people to the app that does it best kept the Hub small enough to read at a glance." },
              { title: "Integration is mostly agreement", body: "Moving the data was the easy part. Deciding what “done” means, whose record wins and when a day ends took most of the thinking." },
              { title: "Privacy is easier to design than to add", body: "Writing down what each app sends, before building the connection, settled arguments the code would have started later." },
            ].map(item => (
              <div key={item.title} className="border-l-2 border-site-border pl-5">
                <h3 className="text-sm font-semibold text-site-ink mb-1">{item.title}</h3>
                <p className="text-sm text-site-muted leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <Divider />

        {/* ── CTA ── */}
        <div className="bg-site-tint border border-site-accent/20 rounded-2xl px-5 sm:px-8 py-10 text-center">
          <p className="text-sm text-site-muted mb-2">This project reflects how I approach product problems: find the work people are doing between their tools, and design it away.</p>
          <h2 className="text-xl font-bold text-site-ink mb-5">If that&apos;s relevant to what you&apos;re building, I&apos;d welcome the conversation.</h2>
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded-md bg-site-action text-site-onaction text-[19px] font-bold hover:brightness-110 transition mb-3"
          >
            Connect on LinkedIn
          </a>
          <p className="text-xs text-site-muted">{CONTACT.email}</p>
        </div>

      </article>
    </div>
  );
}
