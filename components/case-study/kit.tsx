// The shared parts of every case study, so they all keep the same sections, order and look.
// The format is described in docs/case-studies/README.md.
import type { ReactNode } from "react";
import Link from "next/link";
import AppMark from "@/components/ui/AppMark";
import NextProject from "@/components/work/NextProject";
import { getProject, type ProjectSlug } from "@/lib/projects";
import { SOURCES } from "@/lib/sources";

/** Clears the site header and the section bar when a jump link lands. */
const JUMP = "scroll-mt-32";

/* ── Text and boxes ─────────────────────────────────────────── */

export function Label({ children }: { children: ReactNode }) {
  return <p className="text-xs text-site-accent font-semibold uppercase tracking-widest mb-2">{children}</p>;
}

export function SectionHeading({ children }: { children: ReactNode }) {
  return <h2 className="text-2xl font-bold text-site-ink mb-5 leading-snug">{children}</h2>;
}

export function P({ children }: { children: ReactNode }) {
  return <p className="text-site-muted leading-relaxed mb-5 max-w-2xl">{children}</p>;
}

export function Card({ children }: { children: ReactNode }) {
  return <div className="bg-site-surface border border-site-border rounded-xl p-5">{children}</div>;
}

/** A cited source, linked to the page that says it. */
export function Src({ id, children }: { id: keyof typeof SOURCES; children: ReactNode }) {
  return (
    <a href={SOURCES[id]} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:no-underline">
      {children}
    </a>
  );
}

/** Detail that's worth keeping but not worth scrolling past. Works without JavaScript. */
export function Fold({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group mb-3">
      <summary className="flex min-h-12 items-center gap-3 px-4 py-3 cursor-pointer list-none rounded-xl bg-site-surface border border-site-border hover:border-site-strong [&::-webkit-details-marker]:hidden">
        <span className="text-sm font-semibold text-site-ink flex-1">{title}</span>
        <svg className="w-4 h-4 text-site-muted group-open:rotate-180 transition-transform shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <div className="pt-4 pb-6">{children}</div>
    </details>
  );
}

export function Section({ id, label, title, children }: { id: string; label: string; title?: string; children: ReactNode }) {
  return (
    <section id={id} className={`${JUMP} mb-16 pb-16 border-b border-site-border last-of-type:border-0 last-of-type:pb-0`}>
      <Label>{label}</Label>
      {title && <SectionHeading>{title}</SectionHeading>}
      {children}
    </section>
  );
}

/* ── Lists ──────────────────────────────────────────────────── */

type Point = { title: string; body: ReactNode };

export function Points({ items, columns = 2 }: { items: Point[]; columns?: 2 | 3 }) {
  return (
    <div className={`grid grid-cols-1 gap-3 mb-5 ${columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
      {items.map((item) => (
        <Card key={item.title}>
          <h3 className="text-sm font-semibold text-site-ink mb-1.5">{item.title}</h3>
          <p className="text-sm text-site-muted leading-relaxed">{item.body}</p>
        </Card>
      ))}
    </div>
  );
}

/** Rows of a name and what to know about it. */
export function Rows({ items }: { items: [string, ReactNode][] }) {
  return (
    <div className="bg-site-surface border border-site-border rounded-xl overflow-hidden divide-y divide-site-border">
      {items.map(([name, note]) => (
        <div key={name} className="px-4 py-3 flex flex-col sm:flex-row gap-0.5 sm:gap-4">
          <p className="text-sm font-medium text-site-secondary sm:w-56 sm:shrink-0">{name}</p>
          <p className="text-sm text-site-muted leading-relaxed">{note}</p>
        </div>
      ))}
    </div>
  );
}

/** How the gap was checked: what I lived, what I read. */
export function GapCheck({ mine, compared, finding }: { mine: string; compared: string; finding: string }) {
  return (
    <div className="bg-site-surface border border-site-border rounded-xl px-5 py-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {[["Personal experience", mine], ["Competitive analysis", compared]].map(([name, text]) => (
          <div key={name} className="border-l-2 border-site-accent pl-4">
            <p className="text-xs text-site-muted uppercase tracking-wider font-medium mb-1">{name}</p>
            <p className="text-sm text-site-muted leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-site-muted mt-4 pt-4 border-t border-site-border">Finding: {finding}</p>
    </div>
  );
}

export function TargetUser({ who, body, traits }: { who: string; body: string; traits: [string, string][] }) {
  return (
    <div className="bg-site-tint rounded-2xl px-5 sm:px-7 py-7 mb-5 border border-site-border">
      <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-3">First target user</p>
      <h3 className="text-lg font-bold text-site-ink mb-3">{who}</h3>
      <p className="text-sm text-site-secondary max-w-xl leading-relaxed mb-5">{body}</p>
      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {traits.map(([name, detail]) => (
          <div key={name} className="bg-site-surface/60 rounded-lg px-3 py-2.5">
            <dt className="text-xs font-semibold text-site-tintink mb-0.5">{name}</dt>
            <dd className="text-xs text-site-muted leading-relaxed">{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Insight({ quote, body, harder, harderBody }: { quote: string; body: string; harder: string; harderBody: string }) {
  return (
    <>
      <div className="bg-site-tint rounded-2xl px-5 sm:px-7 py-8 mb-5 border border-site-border">
        <h2 className="text-2xl font-bold text-site-ink leading-snug mb-4">&ldquo;{quote}&rdquo;</h2>
        <p className="text-sm text-site-secondary max-w-xl leading-relaxed">{body}</p>
      </div>
      <div className="px-5 sm:px-7 mb-7">
        <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-2">The harder problem</p>
        <p className="text-lg font-bold text-site-ink leading-snug mb-2">{harder}</p>
        <p className="text-sm text-site-muted max-w-xl leading-relaxed">{harderBody}</p>
      </div>
    </>
  );
}

/** A modeled outcome: always a range, always labeled, always with what would disprove it. */
export function Model({ baseline, low, high, wrong, note }: {
  baseline: { value: string; label: string; source: ReactNode };
  low: { value: string; label: string };
  high: { value: string; label: string };
  wrong: string;
  note?: ReactNode;
}) {
  return (
    <div className="bg-site-tint rounded-2xl px-5 sm:px-7 py-7 mb-5 border border-site-border">
      <p className="text-xs text-site-muted uppercase tracking-widest font-medium mb-1">Modeled impact</p>
      <p className="text-sm text-site-muted mb-5">A what-if. The improvement is my assumption. Nothing here was measured.</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        {[
          { ...baseline, name: "Baseline", note: baseline.source },
          { ...low, name: "Low case", note: null },
          { ...high, name: "High case", note: null },
        ].map((item) => (
          <div key={item.name} className="bg-site-surface/60 rounded-xl px-4 py-4">
            <p className="text-xs font-medium text-site-muted mb-1">{item.name}</p>
            <p className="text-2xl font-bold text-site-tintink mb-1">{item.value}</p>
            <p className="text-xs text-site-secondary leading-relaxed">{item.label}</p>
            {item.note && <p className="text-xs text-site-muted leading-relaxed mt-1">{item.note}</p>}
          </div>
        ))}
      </div>
      <p className="text-sm text-site-secondary leading-relaxed max-w-2xl">
        <span className="font-semibold text-site-ink">What would prove me wrong: </span>{wrong}
      </p>
      {note && <p className="text-sm text-site-muted leading-relaxed max-w-2xl mt-3">{note}</p>}
    </div>
  );
}

export function DecisionMap({ rows }: { rows: [string, string, string][] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-site-border">
      <table className="w-full text-left table-fixed">
        <thead className="bg-site-tint">
          <tr>
            {["Product decision", "Metric", "Why it pays"].map((h) => (
              <th key={h} scope="col" className="px-3 sm:px-4 py-2.5 text-xs font-semibold text-site-muted">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-site-border">
          {rows.map(([decision, metric, value]) => (
            <tr key={decision} className="align-top">
              <th scope="row" className="px-3 sm:px-4 py-3 text-sm font-medium text-site-secondary">{decision}</th>
              <td className="px-3 sm:px-4 py-3 text-sm text-site-muted">{metric}</td>
              <td className="px-3 sm:px-4 py-3 text-sm text-site-muted leading-relaxed">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Demo({ subtitle, title, problem, decision, children }: {
  subtitle: string; title: string; problem: string; decision: string; children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-16 last:mb-0">
      <div className="lg:sticky lg:top-32">
        <Label>{subtitle}</Label>
        <h3 className="text-lg font-bold text-site-ink mb-5">{title}</h3>
        <div className="space-y-4">
          <div className="border-l-2 border-site-border pl-4">
            <p className="text-xs text-site-muted uppercase tracking-wider font-medium mb-1">The problem</p>
            <p className="text-sm text-site-secondary leading-relaxed">{problem}</p>
          </div>
          <div className="border-l-2 border-site-accent pl-4">
            <p className="text-xs text-site-muted uppercase tracking-wider font-medium mb-1">The decision</p>
            <p className="text-sm text-site-secondary leading-relaxed">{decision}</p>
          </div>
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
}

type Decision = { title: string; body: string; tradeoff: string };

function DecisionCards({ items }: { items: Decision[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {items.map((item) => (
        <Card key={item.title}>
          <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
            <h3 className="text-sm font-semibold text-site-ink">{item.title}</h3>
            <span className="text-xs text-site-tintink bg-site-tint px-2 py-0.5 rounded-full">{item.tradeoff}</span>
          </div>
          <p className="text-sm text-site-muted leading-relaxed">{item.body}</p>
        </Card>
      ))}
    </div>
  );
}

/** Five in view, the rest folded. */
export function Decisions({ items }: { items: Decision[] }) {
  const more = items.slice(5);
  return (
    <>
      <div className="mb-5"><DecisionCards items={items.slice(0, 5)} /></div>
      {more.length > 0 && <Fold title={`${more.length === 3 ? "Three" : more.length} more decisions`}><DecisionCards items={more} /></Fold>}
    </>
  );
}

/** What changed during build: each title is the change, and opens to the reason. */
export function Changes({ items }: { items: [string, string][] }) {
  return (
    <>
      <p className="text-xs text-site-accent font-semibold uppercase tracking-widest mt-8 mb-4">What changed during build</p>
      {items.map(([title, body]) => (
        <Fold key={title} title={title}>
          <p className="text-sm text-site-muted leading-relaxed max-w-2xl px-4">{body}</p>
        </Fold>
      ))}
    </>
  );
}

export function Metrics({ groups }: { groups: { category: string; metrics: [string, string][] }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {groups.map((group) => (
        <Card key={group.category}>
          <p className="text-xs text-site-accent font-semibold uppercase tracking-wider mb-3">{group.category}</p>
          <dl className="space-y-2.5">
            {group.metrics.map(([name, why]) => (
              <div key={name}>
                <dt className="text-sm font-medium text-site-secondary">{name}</dt>
                <dd className="text-sm text-site-muted leading-relaxed">{why}</dd>
              </div>
            ))}
          </dl>
        </Card>
      ))}
    </div>
  );
}

export function Priorities({ items }: { items: { title: string; priority: "High" | "Medium"; body: string }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
      {items.map((item) => (
        <Card key={item.title}>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-sm font-semibold text-site-ink">{item.title}</h3>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${item.priority === "High" ? "bg-site-tint text-site-tintink" : "bg-site-slot text-site-muted"}`}>
              {item.priority}
            </span>
          </div>
          <p className="text-sm text-site-muted leading-relaxed">{item.body}</p>
        </Card>
      ))}
    </div>
  );
}

export function Lessons({ items }: { items: [string, string][] }) {
  return (
    <>
      <p className="text-xs text-site-accent font-semibold uppercase tracking-widest mb-5">What building this taught me</p>
      <div className="space-y-4 max-w-2xl">
        {items.map(([title, body]) => (
          <div key={title} className="border-l-2 border-site-border pl-5">
            <h3 className="text-sm font-semibold text-site-ink mb-1">{title}</h3>
            <p className="text-sm text-site-muted leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </>
  );
}

/* ── The page around the sections ───────────────────────────── */

const NAV = [
  ["problem", "Problem"],
  ["market", "Market"],
  ["insight", "Insight"],
  ["business-case", "Business Case"],
  ["demos", "Demos"],
  ["decisions", "Decisions"],
  ["scope", "Scope"],
  ["metrics", "Metrics"],
  ["next", "What's Next"],
];

const primary = "inline-flex items-center gap-2 px-6 py-3 rounded-md bg-site-deepbtn text-site-ondeepbtn text-[19px] font-bold hover:brightness-110 transition";
const secondary = "inline-flex items-center gap-2 px-6 py-[11px] rounded-md border border-site-deepsub text-site-ondeep text-[19px] font-medium hover:bg-site-ondeep/10 transition-colors";

export default function CaseStudy({ slug, what, hook, built, stats, statsLine, three, proof, audit = false, closing, children }: {
  slug: ProjectSlug;
  what: string;
  hook: string;
  built: string;
  stats: { value: string; label: string; source: ReactNode }[];
  statsLine: string;
  /** The three decisions that matter most, right under the hero. */
  three: [string, string][];
  /** One measured result, when there is one. */
  proof?: ReactNode;
  /** Adds the UX audit, a section only FreshPrep has, to the section bar. */
  audit?: boolean;
  closing: string;
  children: ReactNode;
}) {
  const project = getProject(slug)!;
  const nav = audit ? [...NAV.slice(0, 7), ["audit", "UX Audit"], ...NAV.slice(7)] : NAV;
  return (
    <div data-theme={project.color} className={`theme-${project.color} bg-site-bg min-h-screen`}>
      {/* ── HERO: the Home hero's roles, in this app's colors ── */}
      <section data-deep-hero className="bg-site-deep text-site-ondeep">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-14 sm:pb-16">
          <Link href="/#work" className="inline-flex min-h-11 items-center text-sm text-site-deepsub hover:text-site-ondeep transition-colors">
            Back to projects
          </Link>
          <p className="mt-6 text-[13px] uppercase tracking-[0.16em] text-site-deepsub mb-5">PM Case Study</p>
          <div className="flex items-center gap-4 mb-6">
            <AppMark slug={slug} size={56} />
            <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.025em]">{project.name}</h1>
          </div>
          <p className="text-lg sm:text-xl leading-relaxed max-w-2xl mb-3">{what}</p>
          <p className="font-display font-semibold text-lg sm:text-xl leading-snug text-site-deepaccent max-w-2xl mb-2">{hook}</p>
          <p className="text-[15px] text-site-deepsub max-w-xl">{built}</p>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-9 mb-4 max-w-xl">
            {stats.map((item) => (
              <div key={item.value} className="border border-site-deepline rounded-xl px-2.5 sm:px-3 py-3">
                <p className="font-display text-xl sm:text-2xl font-bold text-site-deepaccent mb-0.5">{item.value}</p>
                <p className="text-xs text-site-ondeep leading-snug mb-1">{item.label}</p>
                <p className="text-xs text-site-deepsub">{item.source}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-site-deepsub max-w-xl mb-8">{statsLine}</p>

          <div className="flex flex-wrap gap-3">
            <a href="#demos" className={primary}>Jump to interactive demos</a>
            {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className={secondary}>Try it live</a>}
          </div>
        </div>
      </section>

      <nav aria-label="Sections" className="sticky top-16 z-40 bg-site-bg/90 backdrop-blur border-b border-site-border">
        <div className="max-w-5xl mx-auto px-1 sm:px-3 flex items-center overflow-x-auto scrollbar-hide">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-xs text-site-muted hover:text-site-ink whitespace-nowrap px-3 rounded-full hover:bg-site-surface transition-colors font-medium">
              {label}
            </a>
          ))}
        </div>
      </nav>

      <article className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <section aria-labelledby="three" className="mb-16">
          <h2 id="three" className="text-2xl font-bold text-site-ink mb-5 leading-snug">The short version: three decisions</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {three.map(([title, body], i) => (
              <li key={title} className="border-t-2 border-site-accent pt-4">
                <h3 className="font-semibold text-site-ink mb-1.5">{i + 1}. {title}</h3>
                <p className="text-sm text-site-muted leading-relaxed">{body}</p>
              </li>
            ))}
          </ol>
          {proof && <p className="mt-6 text-site-secondary leading-relaxed max-w-2xl">{proof}</p>}
        </section>
        {children}
        <p className="text-lg font-semibold text-site-ink leading-snug max-w-2xl border-l-2 border-site-accent pl-5">{closing}</p>
      </article>
      <NextProject slug={slug} />
    </div>
  );
}
