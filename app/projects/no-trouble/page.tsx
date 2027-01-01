import type { Metadata } from "next";
import Link from "next/link";
import AppMark from "@/components/ui/AppMark";
import { CONTACT } from "@/lib/contact";
import NoTroubleBuilderDemo from "@/components/demos/NoTroubleBuilderDemo";
import NoTroubleMessageDemo from "@/components/demos/NoTroubleMessageDemo";
import NoTroubleReportDemo from "@/components/demos/NoTroubleReportDemo";
import NoTroubleSessionDemo from "@/components/demos/NoTroubleSessionDemo";

export const metadata: Metadata = {
  title: "No Trouble Case Study | Garrett Young",
  description: "A PM case study: No Trouble, guided troubleshooting that helps support agents ask the right question next.",
};

// Same sections, in the same order, as FreshPrep and MakePerfect. See docs/case-studies/README.md.
// Product facts come from No Trouble's repo (README.md, ROADMAP.md). Recheck them there before changing one.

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

export default function NoTroubleCaseStudy() {
  return (
    <div data-theme="nt" className="theme-nt bg-site-bg min-h-screen">

      {/* ── HERO: the Home hero's roles, in this app's colors ── */}
      <section data-deep-hero className="bg-site-deep text-site-ondeep">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-14 sm:pb-16">
          <Link href="/projects" className="text-sm text-site-deepsub hover:text-site-ondeep transition-colors">
            Back to projects
          </Link>

          <p className="mt-10 text-[13px] uppercase tracking-[0.16em] text-site-deepsub mb-5">PM Case Study</p>
          <div className="flex items-center gap-4 mb-6">
            <AppMark slug="no-trouble" size={56} />
            <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.025em]">No Trouble</h1>
          </div>

          <p className="text-lg sm:text-xl leading-relaxed max-w-2xl mb-3">
            Guided troubleshooting for support agents. Paste what the customer wrote, answer one question at a time, and finish with a fix or a report engineering can use.
          </p>
          <p className="font-display font-semibold text-lg sm:text-xl leading-snug text-site-deepaccent max-w-2xl mb-2">
            No Trouble gives a new agent the next question a senior agent would ask.
          </p>
          <p className="text-[15px] text-site-deepsub max-w-xl">
            Built solo. Live on the web, free to try, no account needed.
          </p>

          <div className="grid grid-cols-3 gap-3 mt-9 mb-4 max-w-xl">
            {[
              { value: "64%",     label: "of tech support issues are solved on first contact",   source: "SQM Group, 2026" },
              { value: "2.7 min", label: "a call spent searching for information, on average",   source: "Verint, 2026"    },
              { value: "~1 in 3", label: "agents say they're likely to quit within six months", source: "Verint, 2026"    },
            ].map(item => (
              <div key={item.value} className="border border-site-deepline rounded-xl px-3 py-3">
                <p className="font-display text-xl sm:text-2xl font-bold text-site-deepaccent mb-0.5">{item.value}</p>
                <p className="text-xs text-site-ondeep leading-snug mb-1">{item.label}</p>
                <p className="text-xs text-site-deepsub">{item.source}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-site-deepsub max-w-xl mb-8">When an experienced agent leaves, the order they ask questions in leaves with them.</p>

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
          <SectionHeading>The hard part of a ticket is knowing what to ask.</SectionHeading>

          <p className="text-site-muted leading-relaxed mb-2 max-w-2xl">
            A support agent covers dozens of things that can break, and customers describe all of them in their own words. The best agents know which question to ask first. That knowledge took years, and it mostly lives in their heads.
          </p>
          <p className="text-site-muted text-sm mb-8 max-w-xl">
            Everyone else searches, guesses or asks a colleague, while the customer waits.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {[
              {
                title: "New agents start from zero",
                body: "They haven't seen this failure before, so they try things in whatever order comes to mind.",
              },
              {
                title: "The answer is in a long article",
                body: "The steps are written down somewhere, in a page nobody can read while a customer is on the line.",
              },
              {
                title: "Customers repeat themselves",
                body: "Each new person asks the same questions, because nobody recorded what was already answered.",
              },
              {
                title: "Escalations arrive half empty",
                body: "Engineering gets “customer says it's broken” and has to send questions back before any work starts.",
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
                ["Knowledge bases",           "Hold the answer once you know what to search for. Working that out is the hard part."],
                ["Ticketing systems",         "Track the ticket well. What to ask next is still up to the agent."],
                ["Saved replies and macros",  "Speed up the answer. They can't tell you which answer is right."],
                ["Guided-flow platforms",     "The closest fit, built for large teams. Zingtree's pricing starts at $36,000 a year."],
              ].map(([tool, gap]) => (
                <div key={tool} className="px-4 py-3 flex flex-col sm:flex-row sm:gap-4">
                  <p className="text-sm font-medium text-site-secondary sm:w-56 sm:shrink-0 mb-0.5 sm:mb-0">{tool}</p>
                  <p className="text-sm text-site-muted">{gap}</p>
                </div>
              ))}
              <div className="px-4 py-3 flex flex-col sm:flex-row sm:gap-4 bg-site-accent/5">
                <p className="text-sm font-semibold text-site-accent sm:w-56 sm:shrink-0 mb-0.5 sm:mb-0">No Trouble</p>
                <p className="text-sm text-site-secondary">Starts from the customer&apos;s words, asks one question at a time, and ranks the likely causes as you go. If it can&apos;t be fixed, the report is already written.</p>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* ── MARKET ── */}
        <section id="market" className="mb-16">
          <Label>The Opportunity</Label>
          <SectionHeading>Support tools manage the ticket. Few guide the thinking.</SectionHeading>

          <p className="text-site-muted leading-relaxed mb-6 max-w-2xl">
            Most investment in support now goes to answering customers without an agent. The problems that still reach a person are the ones that need diagnosing, and that person gets the least help.
          </p>

          <div className="bg-site-surface border border-site-border rounded-xl px-5 py-5 mb-8">
            <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-3">Market Context</p>
            <p className="text-sm text-site-muted leading-relaxed max-w-2xl">
              Tech support resolves 64% of issues on the first contact, against 71% across call centers (SQM Group, 2026). In a survey of 1,000 agents, nearly half of calls meant stopping to search for information, for an average of 2.7 minutes a call. Nearly a third of those agents said they were likely to quit within six months, taking what they know with them (Verint, 2026, reported by CX Dive).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {[
              {
                title: "Knowledge leaves with people",
                body: "When a senior agent quits, so does the order they ask questions in. Articles rarely capture that.",
              },
              {
                title: "Guided flows need setting up",
                body: "The platforms give you a builder. Someone still has to write the troubleshooting before it helps anyone.",
              },
              {
                title: "The handoff is an afterthought",
                body: "Tools route a ticket to engineering. Whether it arrives with enough to act on depends on who wrote it.",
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
                <p className="text-sm text-site-muted leading-relaxed">I&apos;ve worked both ends of a handoff: in technical support, where I had to work out what to ask, and then as an escalations specialist, where I saw what was missing when a ticket arrived.</p>
              </div>
              <div className="border-l-2 border-site-accent pl-4">
                <p className="text-xs text-site-muted uppercase tracking-wider font-medium mb-1">Competitive analysis</p>
                <p className="text-sm text-site-muted leading-relaxed">Compared the product pages of Zingtree, Stonly and Zendesk. Zingtree and Stonly both offer guided paths for agents. None of the pages I read mentioned ranking likely causes, or a report written for engineering.</p>
              </div>
            </div>
            <p className="text-xs text-site-muted mt-4 pt-4 border-t border-site-border">Finding: guided steps exist. The openings are knowing where to start, seeing why, and handing over what you learned.</p>
          </div>

          {/* Target user */}
          <div className="bg-site-tint rounded-2xl px-5 sm:px-7 py-8 mb-8 border border-site-accent/20">
            <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-3">Initial target user</p>
            <h3 className="text-lg font-bold text-site-ink mb-3">
              Newer agents on small software support teams, who handle technical problems without a senior agent beside them.
            </h3>
            <p className="text-sm text-site-secondary max-w-xl leading-relaxed mb-5">
              Not call centers reading from a script. Not engineers on call. Someone with a customer waiting, a problem they haven&apos;t seen before, and a good reason not to guess.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: "Little time",        detail: "They need the next question now. An article to read comes second." },
                { label: "Wide coverage",      detail: "Sign-in in the morning, email at lunch, a slow database by three." },
                { label: "Judged on handoffs", detail: "A complete escalation earns trust. A thin one comes straight back." },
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
              &ldquo;An expert&apos;s real skill is the order they ask things in.&rdquo;
            </h2>
            <p className="text-sm text-site-secondary max-w-xl leading-relaxed">
              Senior agents don&apos;t know every answer. They know which question rules out the most. So No Trouble teaches the sequence: one question, then the next best one, with the likely causes moving where you can see them.
            </p>
          </div>

          <div className="bg-site-tint rounded-2xl px-5 sm:px-7 py-8 mb-8 border border-site-accent/10">
            <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-3">The harder problem</p>
            <p className="text-lg font-bold text-site-ink leading-snug mb-3">
              Fixing the ticket is half the job. The other half is the ticket you can&apos;t fix.
            </p>
            <p className="text-sm text-site-muted max-w-xl leading-relaxed">
              Troubleshooting that ends in “escalate” usually throws away everything learned on the way. If each answer is saved as it&apos;s given, a dead end for the agent becomes a head start for engineering.
            </p>
          </div>

          <p className="text-xs text-site-accent font-semibold uppercase tracking-widest mb-5">How that shaped the strategy</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                title: "Start where the customer is",
                body: "Paste their message, search a symptom or look up an error code. Not sure? Triage asks a few general questions first.",
              },
              {
                title: "Show the reasoning",
                body: "Causes rise and fall with each answer, and every check says why it matters. Agents learn the method while they use it.",
              },
              {
                title: "Nothing gets asked twice",
                body: "Answers, checks and notes follow the ticket, even when it moves to a different workflow or to engineering.",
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
          <SectionHeading>The design centers on one metric: first contact resolution.</SectionHeading>

          <p className="text-site-muted leading-relaxed mb-4 max-w-2xl">
            First contact resolution is the share of problems solved without the customer coming back. For tech support it averages 64%, so more than a third of customers need at least one more conversation (SQM Group, 2026).
          </p>

          <p className="text-site-muted leading-relaxed mb-8 max-w-2xl">
            It&apos;s also a number support leaders already watch. SQM finds that each point of improvement brings about a point of customer satisfaction. Asking the right question early is the most direct way to move it.
          </p>

          {/* Visual 1 — Modeled Impact */}
          <div className="bg-site-tint rounded-2xl px-5 sm:px-7 py-8 mb-8 border border-site-accent/20">
            <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-1">Modeled Impact</p>
            <p className="text-xs text-site-muted italic mb-5">Illustrative model only. Improvement rate assumed, not measured. Baseline from SQM Group, 2026.</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {[
                { value: "64%",         label: "First contact resolution baseline",       note: "SQM Group average for tech support (2026)"                         },
                { value: "+4pp",        label: "Modeled improvement",                     note: "Assumed, if agents reach the right question sooner"                },
                { value: "40 fewer",    label: "Customers coming back per 1,000 problems", note: "At the modeled improvement rate, illustrative only"               },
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
                The cost side is simple. Everything runs in the agent&apos;s browser, including the part that reads a customer&apos;s message, so another ticket costs nothing to serve. Shared team workspaces would add the first real hosting cost.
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
                { decision: "Starting from the customer's message", metric: "Time to first useful question",   value: "Less time searching while the customer waits."                         },
                { decision: "One question at a time",               metric: "First contact resolution",        value: "Newer agents rule things out in the order an expert would."            },
                { decision: "Reports that write themselves",        metric: "Escalations sent back",           value: "Engineering starts on the problem, and the customer isn't asked again." },
                { decision: "Workflows anyone can edit",            metric: "Share of tickets with a workflow", value: "What one agent works out becomes the next agent's starting point."     },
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
          <SectionHeading>Interactive demos of the highest-leverage product decisions behind No Trouble.</SectionHeading>
          <div className="space-y-1 text-sm text-site-muted mb-12 max-w-xl">
            <p>Each one follows the real app&apos;s rules, on made-up tickets. Nothing you tap leaves this page.</p>
            <p>
              The full app is live and free to try:{" "}
              <a href="https://no-trouble.vercel.app" target="_blank" rel="noopener noreferrer" className="text-site-accent underline underline-offset-2">open No Trouble</a>.
            </p>
          </div>

          <div className="space-y-24">
            <DemoSection
              subtitle="Starting Point Design"
              title="Start from what the customer wrote"
              problem="Customers write “our invoices end up in junk.” The workflow is called “Emails going to spam.” A new agent has to translate before they can search."
              insight="Paste the message and it suggests the workflows that fit, quoting the sentence that points to each. The agent still chooses. When nothing fits, it says so."
            >
              <NoTroubleMessageDemo />
            </DemoSection>

            <DemoSection
              subtitle="Workflow Design"
              title="One question, then the next best one"
              problem="A long checklist treats every cause as equally likely. Agents run all of it, or skip to the step they remember."
              insight="Each answer moves the likely causes and decides what comes next. Going back undoes an answer and its effect, so a wrong tap never skews the result. If the trail leads elsewhere, the session moves there with everything it knows."
            >
              <NoTroubleSessionDemo />
            </DemoSection>

            <DemoSection
              subtitle="Handoff Design"
              title="An escalation that answers the questions first"
              problem="“Customer isn't getting emails, please look” starts a round of questions. The engineer waits for the agent, and the agent waits for the customer."
              insight="The report asks for what engineering needs for that kind of problem, and can't be copied until it's there. The session fills in the path, the checks and the remaining causes."
            >
              <NoTroubleReportDemo />
            </DemoSection>

            <DemoSection
              subtitle="Authoring Design"
              title="Catch the dead end before an agent does"
              problem="Support leads know their product's problems best, but a branching workflow is easy to break. One missing link strands an agent with a customer on the line."
              insight="The builder checks every path as you edit. Dead ends, loops and steps nobody can reach are listed in plain words, and it won't publish until they're fixed."
            >
              <NoTroubleBuilderDemo />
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
                title: "It works on day one",
                body: "31 workflows and 65 explained errors come built in. An empty builder would have asked a busy team to do the hard part before seeing any value.",
                tradeoff: "Ready now vs. tailored",
              },
              {
                title: "The message stays on the page",
                body: "A large AI service would handle odder wording. It would also mean sending customers' emails to another company. A small model in the browser keeps them private and costs nothing per use.",
                tradeoff: "Privacy vs. range",
              },
              {
                title: "It suggests, the agent decides",
                body: "You see up to three workflows, each with the sentence behind it. A wrong guess takes one glance to spot.",
                tradeoff: "Control vs. speed",
              },
              {
                title: "High, medium or low, never a percentage",
                body: "The likely causes come from rules written into each workflow. “73% likely” would claim a precision that nothing behind it supports.",
                tradeoff: "Honesty vs. precision",
              },
              {
                title: "Every check says why",
                body: "A reason under each check takes up space. It also keeps checks from being skipped, and teaches the agent something for next time.",
                tradeoff: "Learning vs. brevity",
              },
              {
                title: "“Continue anyway” is allowed",
                body: "An agent who can't run a check can move on. The report lists only what was done, so skipping stays honest without blocking anyone.",
                tradeoff: "Flexibility vs. rigor",
              },
              {
                title: "Buttons and lists, no drag and drop",
                body: "Builders like this often use a canvas you drag boxes around. An outline with menus works the same with a mouse, a finger or a keyboard, and the order comes from the links anyway.",
                tradeoff: "Access vs. visual flair",
              },
              {
                title: "No rankings before ten sessions",
                body: "Insights shows which workflows get escalated most, once there's enough to compare. One bad afternoon shouldn't make a workflow look broken.",
                tradeoff: "Trust vs. early answers",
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
                ["31 guided workflows",              "Across 14 areas, from sign-in and email to slow databases, plus a triage flow for when you don't know where to start."],
                ["Suggestions from a message",       "Paste what the customer wrote and get the workflows that fit. It runs in the browser."],
                ["Error library",                    "65 common errors with causes, checks and fixes, each linked to its workflow."],
                ["Escalation reports",               "Plain text, Markdown or JSON, with the path, checks and notes filled in."],
                ["Several tickets at once",          "Each session keeps its own ticket number and place, and survives a refresh."],
                ["Workflow builder",                 "Write, preview, publish, share as a file, and go back to an earlier version."],
                ["Insights",                         "Which workflows get used, how they end, and where people stop or turn back."],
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
              The first version had to be useful to one agent with nothing to install, sign up for or connect. Anything that needed a team&apos;s approval first had to wait.
            </p>
            <div className="bg-site-surface border border-site-border rounded-xl overflow-hidden">
              <div className="divide-y divide-site-border">
                {[
                  ["Accounts and shared workspaces",     "Everything is saved in one browser. Sharing needs accounts, roles and a server, which only pay off once a team wants them."],
                  ["Ticketing integrations",             "You paste the report across yourself. That works with every ticketing system, including ones I'd never have connected."],
                  ["AI that suggests the next step",     "The written workflows need to prove useful first. Then there's something to measure AI against."],
                  ["Probability scores",                 "They need real outcomes to learn from, and there aren't enough yet."],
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
            <p className="text-xs text-site-muted mt-3 italic">One agent should be able to open it mid-ticket and get value in a minute.</p>
          </div>

          {/* What changed */}
          <p className="text-xs text-site-accent font-semibold uppercase tracking-widest mb-4">What changed during build</p>
          <div className="space-y-2">
            {[
              {
                shift: "Workflows learned to hand off to each other",
                detail: "Each problem began as its own closed path. But a “crash” is often a failed update, and a missing email is often sitting in junk. Now a session can move to another workflow and keep what it has learned.",
              },
              {
                shift: "One session became several",
                detail: "Agents rarely work one ticket at a time, and leaving a session used to end it. Each ticket now has its own, and you can switch between them.",
              },
              {
                shift: "Workflows moved out of the code",
                detail: "The first ones could only be changed by a developer. They became plain files with automatic checks, and that made the builder possible, so a support lead can write their own.",
              },
              {
                shift: "The message reader was rebuilt after a fairer test",
                detail: "The first version used phrases I wrote by hand. It did well on the messages I'd tuned it with and got only 32 of 58 new ones right. Its replacement learned from example messages, and now puts the right workflow first for 80 of 87 it has never seen. AI wrote those messages, so real ones will be harder.",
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
            No support team has used it yet, so there are no results to report. These are the numbers I&apos;d watch in a first trial.
          </p>
          <p className="text-site-muted leading-relaxed mb-8 max-w-2xl">
            The hypothesis: agents who are shown the next question will solve more problems in one conversation, and the ones they can&apos;t solve will reach engineering complete.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {[
              {
                category: "Activation",
                metrics: [
                  { name: "First workflow started in a minute",  why: "An agent mid-ticket won't explore. If the right starting point isn't quick to find, they go back to guessing." },
                  { name: "First session finished",              why: "Reaching a fix or a report is the first proof that the path was worth following." },
                ],
              },
              {
                category: "Engagement",
                metrics: [
                  { name: "Share of tickets worked in a session", why: "Shows whether it's part of the job or a tool for rare emergencies." },
                  { name: "Steps where people turn back",         why: "A question that sends people back is unclear or in the wrong place. This says which one to fix." },
                ],
              },
              {
                category: "Resolution",
                metrics: [
                  { name: "First contact resolution",            why: "The main number: how many customers don't need to come back. Tech support averages 64% (SQM Group, 2026)." },
                  { name: "Escalations sent back with questions", why: "The test of the report. If engineering still has to ask, the required fields are wrong." },
                ],
              },
              {
                category: "Product quality signals",
                metrics: [
                  { name: "Suggestions accepted",                why: "How often agents open a suggested workflow. Real messages are the test that made-up ones can't replace." },
                  { name: "Gap between new and senior agents",   why: "If it works, newer agents should close in on senior agents' results." },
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
                ["Free for one agent",     "What's live today. It costs almost nothing to run, and one agent can bring it to a team."],
                ["Team plan, per agent",   "Shared workflows, approvals and team insights. Priced for small teams that a $36,000 platform doesn't fit."],
                ["Integrations",           "Ticket details in and reports out, for teams that have outgrown copy and paste."],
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
                title: "One real support team",
                priority: "High",
                body: "A few agents, real tickets, a few weeks. It would test the workflows and the suggestions against wording I didn't choose.",
              },
              {
                title: "Shared workflows",
                priority: "High",
                body: "A lead writes it once and the whole team has it. This is the step from a personal tool to a team product.",
              },
              {
                title: "Draft a workflow from a solved ticket",
                priority: "Medium",
                body: "AI could turn a good resolution into a first draft. The builder's checks and a person would still decide what ships.",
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
                title: "The handoff is part of the product",
                body: "It's tempting to treat “escalate” as the end of the flow. Someone else starts there, and designing for them changed what every earlier step had to remember.",
              },
              {
                title: "Content is the product too",
                body: "The screens matter less than whether the next question is the right one. Most of the value sits in 30 carefully ordered workflows.",
              },
              {
                title: "Test on examples you haven't seen",
                body: "A feature that does well on the cases you built it with has only shown that it remembers them. Keeping some examples aside is cheap, and it changed what I shipped.",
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
          <p className="text-sm text-site-muted mb-2">This project reflects how I approach product problems: find the knowledge that lives in a few people&apos;s heads, and design a way for everyone to use it.</p>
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
