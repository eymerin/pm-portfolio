import type { Metadata } from "next";
import Link from "next/link";
import AppMark from "@/components/ui/AppMark";
import { CONTACT } from "@/lib/contact";
import BrobotBargainDemo from "@/components/demos/BrobotBargainDemo";
import BrobotCardDemo from "@/components/demos/BrobotCardDemo";
import BrobotComebackDemo from "@/components/demos/BrobotComebackDemo";
import BrobotRotationDemo from "@/components/demos/BrobotRotationDemo";

export const metadata: Metadata = {
  title: "Brobot Case Study | Garrett Young",
  description: "A PM case study: Brobot, a workout buddy who believes you can do more than you think, and bargains hard to prove it.",
};

// Same sections, in the same order, as FreshPrep and MakePerfect. See docs/case-studies/README.md.
// Product facts come from Brobot's repo (README.md, src/lib). Recheck them there before changing one.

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

export default function BrobotCaseStudy() {
  return (
    <div data-theme="bb" className="theme-bb bg-site-bg min-h-screen">

      {/* ── HERO: the Home hero's roles, in this app's colors ── */}
      <section data-deep-hero className="bg-site-deep text-site-ondeep">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-14 sm:pb-16">
          <Link href="/projects" className="text-sm text-site-deepsub hover:text-site-ondeep transition-colors">
            Back to projects
          </Link>

          <p className="mt-10 text-[13px] uppercase tracking-[0.16em] text-site-deepsub mb-5">PM Case Study</p>
          <div className="flex items-center gap-4 mb-6">
            <AppMark slug="brobot" size={56} />
            <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.025em]">Brobot</h1>
          </div>

          <p className="text-lg sm:text-xl leading-relaxed max-w-2xl mb-3">
            The friend who&apos;s always in your corner and always happy to help. Brobot texts you at gym time, cheers for your best, and bargains hard to help you get there.
          </p>
          <p className="font-display font-semibold text-lg sm:text-xl leading-snug text-site-deepaccent max-w-2xl mb-2">
            He&apos;s tough to talk down because he believes in you. Showing up today helps you tomorrow.
          </p>
          <p className="text-[15px] text-site-deepsub max-w-xl">
            Built solo. Working Android app, with replies written by Claude.
          </p>

          <div className="grid grid-cols-3 gap-3 mt-9 mb-4 max-w-xl">
            {[
              { value: "22.5%", label: "of U.S. adults 25+ meet both exercise guidelines",        source: "CDC, 2022"                 },
              { value: "7%",    label: "Day-30 retention in health apps",                         source: "Adjust, 2023"              },
              { value: "27%",   label: "more gym visits from the best of 54 programs in one study", source: "Milkman et al., 2021" },
            ].map(item => (
              <div key={item.value} className="border border-site-deepline rounded-xl px-3 py-3">
                <p className="font-display text-xl sm:text-2xl font-bold text-site-deepaccent mb-0.5">{item.value}</p>
                <p className="text-xs text-site-ondeep leading-snug mb-1">{item.label}</p>
                <p className="text-xs text-site-deepsub">{item.source}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-site-deepsub max-w-xl mb-8">That program rewarded people for coming back after a missed workout.</p>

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
          <SectionHeading>Workouts get skipped in the five minutes before they start.</SectionHeading>

          <p className="text-site-muted leading-relaxed mb-2 max-w-2xl">
            The plan usually exists. So does the gym membership. What goes missing is the push at 4:45 on a long day, when the couch is right there and nobody will know.
          </p>
          <p className="text-site-muted text-sm mb-8 max-w-xl">
            Fitness apps are good at the workout itself. By the time you open one, the hard part is already over.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {[
              {
                title: "All or nothing",
                body: "A full session feels like too much, so the day becomes a zero. Nobody offers the version you'd actually say yes to.",
              },
              {
                title: "Reminders that don't answer back",
                body: "A notification says “time to work out.” You swipe it away. It has no reply to “I'm tired.”",
              },
              {
                title: "One miss turns into five",
                body: "A broken streak makes the next workout feel pointless. The app that was meant to help is now proof that you quit.",
              },
              {
                title: "No one to answer to",
                body: "A friend waiting at the gym gets you out the door. Most people don't have one every day at the right time.",
              },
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
                ["Workout planners and trackers",  "Help once you've started. They have little to offer someone deciding whether to start."],
                ["Habit trackers",                 "Record that you skipped. A streak counter can't talk you out of it."],
                ["Calendar alerts and reminders",  "Say the same thing every day, and take a swipe for an answer."],
                ["A human coach who texts you",    "Works the way people need it to, at around $150 a month when Future launched (TechCrunch, 2019)."],
              ].map(([tool, gap]) => (
                <div key={tool} className="px-4 py-3 flex flex-col sm:flex-row sm:gap-4">
                  <p className="text-sm font-medium text-site-secondary sm:w-56 sm:shrink-0 mb-0.5 sm:mb-0">{tool}</p>
                  <p className="text-sm text-site-muted">{gap}</p>
                </div>
              ))}
              <div className="px-4 py-3 flex flex-col sm:flex-row sm:gap-4 bg-site-accent/5">
                <p className="text-sm font-semibold text-site-accent sm:w-56 sm:shrink-0 mb-0.5 sm:mb-0">Brobot</p>
                <p className="text-sm text-site-secondary">Texts first and is glad to help any time you text him. He goes to bat for your best effort, then hands you a workout that fits the day, ready to start.</p>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* ── MARKET ── */}
        <section id="market" className="mb-16">
          <Label>The Opportunity</Label>
          <SectionHeading>Plenty of apps coach the workout. Few coach the decision to do it.</SectionHeading>

          <p className="text-site-muted leading-relaxed mb-6 max-w-2xl">
            AI coaching is already crowded, and most of it makes the plan smarter. Brobot works one step earlier, on whether the plan happens at all.
          </p>

          <div className="bg-site-surface border border-site-border rounded-xl px-5 py-5 mb-8">
            <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-3">Market Context</p>
            <p className="text-sm text-site-muted leading-relaxed max-w-2xl">
              Only 22.5% of U.S. adults 25 and over met the federal guidelines for both cardio and strength in 2022 (CDC, National Health Interview Survey). A study of 61,293 gym members tested 54 programs for getting people to go more often. The best one gave a small reward for coming back after a missed workout, and raised weekly visits by 27% (Milkman et al., 2021, Nature). Few of the programs still had an effect after they ended, which is a good argument for a buddy who sticks around.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {[
              {
                title: "AI coaches wait to be opened",
                body: "They'll adjust a plan well once you ask. Someone about to skip isn't asking.",
              },
              {
                title: "Streaks punish the wrong person",
                body: "They motivate people who are already consistent, and give everyone else a reason to stop looking.",
              },
              {
                title: "Accountability is priced as a luxury",
                body: "A person who checks on you daily is a premium service. The checking in is the part that software can do.",
              },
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
                <p className="text-sm text-site-muted leading-relaxed">I had the routines and the equipment. The workouts I missed were the ones after a long day, when I didn&apos;t feel like it and nothing pushed back. I built Brobot for that moment, and I&apos;m his first user.</p>
              </div>
              <div className="border-l-2 border-site-accent pl-4">
                <p className="text-xs text-site-muted uppercase tracking-wider font-medium mb-1">Competitive analysis</p>
                <p className="text-sm text-site-muted leading-relaxed">Compared how the main options are described: AI coaches such as Fitbod and Fitbit (adjusting the plan), a human coach by text (Future), habit trackers, and plain reminders. The one that reaches out and argues with your excuse is the one with a person behind it.</p>
              </div>
            </div>
            <p className="text-xs text-site-muted mt-4 pt-4 border-t border-site-border">Finding: affordable apps help with the workout. Getting someone to start it is mostly left to willpower.</p>
          </div>

          {/* Target user */}
          <div className="bg-site-tint rounded-2xl px-5 sm:px-7 py-8 mb-8 border border-site-accent/20">
            <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-3">Initial target user</p>
            <h3 className="text-lg font-bold text-site-ink mb-3">
              People who know what to do, want to have done it, and keep skipping it.
            </h3>
            <p className="text-sm text-site-secondary max-w-xl leading-relaxed mb-5">
              Not beginners who need instruction. Not athletes chasing numbers. Someone with a routine and a full-time job whose workouts lose to the end of the day.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: "Already bought in",  detail: "They never regret a workout. They only regret the ones they skipped." },
                { label: "Predictable moment", detail: "The skip happens around the same hour each day, so that's when to show up." },
                { label: "Already texting",    detail: "A chat asks nothing new of them. There's no dashboard to learn." },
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
              &ldquo;You usually have more in you than you think at 4:45.&rdquo;
            </h2>
            <p className="text-sm text-site-secondary max-w-xl leading-relaxed">
              A tired person makes a low first offer. A good friend knows you can do more, and says so. So Brobot speaks up for the version of you who wanted this: he starts with the full workout, gives ground slowly, and helps you do the most you can today. If that&apos;s ten minutes, he&apos;s thrilled with ten.
            </p>
          </div>

          <div className="bg-site-tint rounded-2xl px-5 sm:px-7 py-8 mb-8 border border-site-accent/10">
            <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-3">The harder problem</p>
            <p className="text-lg font-bold text-site-ink leading-snug mb-3">
              Getting someone to work out today is a good text message. Getting them back after a bad week is a product.
            </p>
            <p className="text-sm text-site-muted max-w-xl leading-relaxed">
              A friendly voice wears off, and every nudge is easier to ignore than the last. So the design has to work on someone who has stopped answering: kinder words after missed days, a total that never goes down, and a reason to open the message that isn&apos;t guilt.
            </p>
          </div>

          <p className="text-xs text-site-accent font-semibold uppercase tracking-widest mb-5">How that shaped the strategy</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                title: "He goes first",
                body: "The app opens with a text from Brobot at your check-in time. You only have to reply, and even an excuse is a reply.",
              },
              {
                title: "He goes to bat for your best",
                body: "Every day opens at the full 30, even after a bad week. When you waver, he reminds you what you can do before he offers a step down.",
              },
              {
                title: "Every nudge points at one thing",
                body: "Reminders, cards and the widget all lead to the workout or task that's due. Nothing asks for attention just to get it.",
              },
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
          <SectionHeading>The design centers on one metric: coming back after a miss.</SectionHeading>

          <p className="text-site-muted leading-relaxed mb-4 max-w-2xl">
            Health and fitness apps keep only 12% of users by Day 7 and 7% by Day 30 (Adjust, Mobile App Retention Benchmarks 2023). Everyone misses a workout in their first month, so the first miss is where a fitness app keeps people or loses them.
          </p>

          <p className="text-site-muted leading-relaxed mb-8 max-w-2xl">
            That makes the comeback rate the number to design for: of the people who miss a check-in, how many finish a workout within the next seven days? Brobot aims his kindest words and his best surprises at that week, and still asks for the full workout, because he thinks you can do it.
          </p>

          {/* Visual 1 — Modeled Impact */}
          <div className="bg-site-tint rounded-2xl px-5 sm:px-7 py-8 mb-8 border border-site-accent/20">
            <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-1">Modeled Impact</p>
            <p className="text-xs text-site-muted italic mb-5">Illustrative model only. Improvement rate assumed, not measured. Baseline from Adjust, Mobile App Retention Benchmarks 2023.</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {[
                { value: "7%",        label: "Day-30 retention baseline",                  note: "Adjust benchmark for health & fitness apps (2023)"               },
                { value: "+5pp",      label: "Modeled Day-30 retention improvement",       note: "Assumed, if more people return after their first missed workout" },
                { value: "+50 users", label: "Additional retained users per 1,000 signups", note: "At the modeled improvement rate, illustrative only"              },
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
                Retention also has to outrun cost here. Every chat reply is a paid AI call, so an engaged user costs more than one who only taps buttons. Check-ins, reminders, fact cards and achievements are all written ahead of time and cost nothing to show. The AI is saved for the conversation, where it earns its keep.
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
                { decision: "Bargaining hard, then settling",  metric: "Minutes agreed per check-in",     value: "Gets the most out of a hard day, and keeps the day when the full workout is off the table." },
                { decision: "Totals that never reset",         metric: "Comeback rate",                   value: "Someone returning after a bad week still has something to add to."               },
                { decision: "One secret trading card a day",   metric: "Tasks finished per day",          value: "Any task could be the one that opens it, so there's a reason to do the next one." },
                { decision: "Workouts built in chat",          metric: "Time to first workout",           value: "Describe what you want and get a routine, with no setup screen in between."      },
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
          <SectionHeading>Interactive demos of the highest-leverage product decisions behind Brobot.</SectionHeading>
          <div className="space-y-1 text-sm text-site-muted mb-12 max-w-xl">
            <p>Each one is the real app&apos;s screen and rules, on sample data.</p>
            <p>The replies here are scripted, so nothing you tap or type goes to an AI. In the app, Claude writes them.</p>
          </div>

          <div className="space-y-24">
            <DemoSection
              subtitle="Conversation Design"
              title="Talk your way out of it. Try."
              problem="When someone says they're too tired, most apps have two answers: do the whole workout or skip it. So people skip it."
              insight="He opens at 30 and makes the case for you before every step down: 20, then 15, then 10. Whatever you land on, he's glad to help, builds the workout to fit, and cheers you on to a little more. If you're sick, he tells you to rest."
            >
              <BrobotBargainDemo />
            </DemoSection>

            <DemoSection
              subtitle="Motivation Design"
              title="One card a day. Any task could open it."
              problem="Reminders get ignored because they all say the same thing. Handing out something new with each one would only teach people to wait for the next."
              insight="Each day has one trading card: a strange, true fact with its own picture of Brobot. One thing on your list opens it, and which one is a secret. Finish everything and it always opens. Miss it and the same card comes back tomorrow."
            >
              <BrobotCardDemo />
            </DemoSection>

            <DemoSection
              subtitle="System Design"
              title="A rotation that waits for you"
              problem="Plans tied to weekdays punish a missed day. Skip Monday and push day is gone until next week, or the whole week has to be moved around."
              insight="The order only moves when you finish something. A workout can take one turn, come up between all the others, tack onto the end, or sit out as a backup for the worst days. Brobot can build any of these from a chat message."
            >
              <BrobotRotationDemo />
            </DemoSection>

            <DemoSection
              subtitle="Retention Design"
              title="Welcome back, no lecture"
              problem="After a few missed days, a streak of zero and a wall of reminders make quitting feel finished."
              insight="Two misses in a row change his tone, and four change it again. He says the number once, kindly. When you answer, he stops counting and gets on with it. The total of finished workouts never goes down."
            >
              <BrobotComebackDemo />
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
              {
                title: "He doesn't give up on you easily",
                body: "He makes a real case for you before each step down, and ten minutes is his lowest offer. Giving in faster would get more yeses and less effort. If five is truly all you have, just say so and he's all in on five.",
                tradeoff: "Effort vs. an easy yes",
              },
              {
                title: "The app decides, the AI talks",
                body: "The app limits him to one step down per excuse, whatever Claude writes. So a clever argument can't talk him from 30 minutes to 10 in one go. Streaks, cards and what's up next are fixed the same way.",
                tradeoff: "Reliability vs. spontaneity",
              },
              {
                title: "One personality, not a menu of them",
                body: "He's a wholesome gym bro who hypes everything and never insults you. A settings page full of coaching styles would make him feel like software.",
                tradeoff: "Character vs. customization",
              },
              {
                title: "Tough on the excuse, kind to the person",
                body: "He takes on “I'm tired,” never you, and he's happy to help whatever you bring him. No guilt, no sarcasm, no lectures. He pushes because he thinks you can do it, and a real reason, like being sick, ends the bargaining and keeps the streak.",
                tradeoff: "Warmth vs. pressure",
              },
              {
                title: "Cards are written ahead of time",
                body: "All 370 trading cards ship with the app, each with its source and its own picture. Opening one is instant, works offline and costs nothing. New ones arrive with updates.",
                tradeoff: "Cost vs. endless novelty",
              },
              {
                title: "Surprise achievements, no checklist",
                body: "They show up when you earn them, under names like “Baron von Grunt.” The app never lists the locked ones or your progress toward them, so nobody works out for the checklist.",
                tradeoff: "Delight vs. goal-setting",
              },
              {
                title: "He says what he shares, first",
                body: "Your chats go to Anthropic, the company behind Claude. A notice says so before the first message, and nothing is sent until you've seen it.",
                tradeoff: "Trust vs. a faster start",
              },
              {
                title: "Reminders for the rest of life, too",
                body: "The same nudges work for supplements, bedtime or the dishes. That stays in because it's the same job: getting one thing done. Meals and skill practice belong to my other apps.",
                tradeoff: "Usefulness vs. focus",
              },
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
                ["Check-ins that start the conversation", "A time for each day of the week, up to two follow-ups and a last call. They're set ahead on the phone, so they arrive with the app closed."],
                ["Bargaining and trimmed workouts",       "He opens at 30 and gives up a step at a time, never below ten. The exercises are cut to match."],
                ["Workout builder, by hand or in chat",   "Home and gym versions, repeat turns, add-ons and backups. Ask Brobot for a routine and he writes one you can save or change."],
                ["Reminders for anything",                "Set from a screen or by asking him, and checked off in the app or on the widget."],
                ["Trading cards and achievements",        "370 true facts in four rarities, one a day, plus achievements with very silly names."],
                ["Home screen widget",                    "Today's workout and reminders, without opening the app."],
                ["Optional link to my Hub app",           "Shows finished workouts and reminders beside my other apps, if you connect it."],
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
              The first version had to prove one loop: he texts, you answer, you work out, you come back. Anything outside it waited.
            </p>
            <div className="bg-site-surface border border-site-border rounded-xl overflow-hidden">
              <div className="divide-y divide-site-border">
                {[
                  ["A store release",         "It installs on Android today, but it isn't in the Play Store. It needs more people using it first."],
                  ["Calories and meals",      "Already covered by FreshPrep. Adding them here would blur what Brobot is for."],
                  ["Photo proof of workouts", "Turns a buddy into an inspector. Taking your word for it fits him better."],
                  ["Friends and groups",      "A second audience and a second product. One person's habit comes first."],
                  ["An iPhone version",       "The Android app has to prove the idea before I double the work."],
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
            <p className="text-xs text-site-muted mt-3 italic">He&apos;s a better buddy for doing one job.</p>
          </div>

          {/* What changed */}
          <p className="text-xs text-site-accent font-semibold uppercase tracking-widest mb-4">What changed during build</p>
          <div className="space-y-2">
            {[
              {
                shift: "He learned who to bargain with",
                detail: "At first he argued with everyone, even someone who came with a plan: “I have 15 minutes, let's go.” That person had already decided to show up. Now he takes the 15 and pushes them to finish the rest, and saves the hard bargaining for excuses.",
              },
              {
                shift: "The routine list became a flexible rotation",
                detail: "Workouts began as a simple list that took turns. Using it showed that cardio belongs between lifting days, some workouts are extras, and a bad day needs a backup that never joins the order.",
              },
              {
                shift: "The reward became a daily surprise",
                detail: "At first, each card named the one task that opened it. Once you'd done that task, the rest of the list had nothing riding on it. Now the task is a secret, so every one is worth finishing.",
              },
              {
                shift: "Brobot got a body to match his personality",
                detail: "He began as a friendly face on a small grey body. Now he's built like a gym machine, and the screen on his chest shows what he's up to: a racing heartbeat when he lifts, a low battery when he's tired.",
              },
              {
                shift: "Chat changes now come with a receipt",
                detail: "Brobot can set reminders from a message, and once he said one was set when it wasn't. The app now adds its own card showing exactly what was saved, or that nothing was.",
              },
              {
                shift: "Anyone can use it without an API key",
                detail: "The first version asked you to paste in your own key for the AI, which only worked for me. That moved to a server with daily limits, so a new user can just open the app and talk.",
              },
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
            I&apos;m the main user so far, so there are no results to report yet. These are the numbers that would tell me whether Brobot works for anyone else.
          </p>
          <p className="text-site-muted leading-relaxed mb-8 max-w-2xl">
            The hypothesis: people with someone arguing for their best effort will do more on hard days, skip fewer of them, and come back sooner after the ones they miss.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {[
              {
                category: "Activation",
                metrics: [
                  { name: "First reply to a check-in",         why: "The product starts when someone answers. If the first text gets no reply, nothing after it matters." },
                  { name: "First workout within three days",   why: "Motivation is highest at install. A finished workout is the first proof that he's worth listening to." },
                ],
              },
              {
                category: "Engagement",
                metrics: [
                  { name: "Check-ins that end in a workout",   why: "The core behavior. Splitting it by length shows how much he wins on a hard day, and how often ten minutes saves one." },
                  { name: "Nudges needed per workout",         why: "Should fall over time. If it climbs, the reminders are turning into noise." },
                ],
              },
              {
                category: "Retention",
                metrics: [
                  { name: "Comeback rate after a missed check-in", why: "The main number: how many people finish a workout within seven days of a miss. It's the moment the product is built for." },
                  { name: "7-day and 30-day return rate",         why: "The comparison with everyone else. The bar for health and fitness apps is 12% and 7% (Adjust, 2023)." },
                ],
              },
              {
                category: "Product quality signals",
                metrics: [
                  { name: "Share of workouts at ten minutes or less", why: "Some is the point. If it's nearly all of them, he's giving in too easily or the full workouts are too long." },
                  { name: "Notifications turned off",                 why: "The clearest sign that the buddy has become a pest." },
                ],
              },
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
                ["Free tier",          "Check-ins, routines, reminders and cards, with a daily limit on chat. Everything except chat costs almost nothing to run."],
                ["Subscription",       "More conversation and more custom workouts. The price follows the cost, since chat is the part that's paid for by use."],
                ["Card and voice packs", "New fact cards and new personalities, for people who already like having him around."],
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
              {
                title: "Put him on other phones",
                priority: "High",
                body: "A handful of people who skip workouts, for a month. The comeback rate can't be learned from one user who also built the app.",
              },
              {
                title: "Receipts for every change",
                priority: "High",
                body: "Reminders set in chat show what was saved. Changes to check-in times should work the same way.",
              },
              {
                title: "Better timing",
                priority: "Medium",
                body: "He already notices which days you tend to skip. Next, he should suggest a better time for them instead of trying harder at the same one.",
              },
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
              {
                title: "Personality is product design",
                body: "How he talks decides whether people answer him. Rules like “always open with the full workout” and “never guilt” did more for the product than any screen.",
              },
              {
                title: "A reward can train the wrong habit",
                body: "A new fact in every reminder would have paid people to ignore him. One card a day, however many nudges go out, and only finishing something opens it.",
              },
              {
                title: "Use AI where the answer changes, and rules where it can't",
                body: "An excuse needs a fresh reply. A streak needs to be right. Keeping those apart made him funnier, cheaper and easier to trust.",
              },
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
          <p className="text-sm text-site-muted mb-2">This project reflects how I approach product problems: find the moment where people give up, design for that moment, and tie it to whether they come back.</p>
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
