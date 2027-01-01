"use client";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { useEffect, useId, useRef } from "react";
import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import styles from "./makePerfect.module.css";

// The MakePerfect app's parts, for its demos: its look, its words and its rules for weeks, ranks and results
// (makeperfect: src/index.html and src/js). When the app changes, change these to match. The screens are in
// makePerfectScreens.tsx. Everything is scripted: nothing is saved, and nothing leaves the page.

const inter = Inter({ subsets: ["latin"], variable: "--font-mp", preload: false });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-mp-display", preload: false });

/** The app's class names, looked up in its stylesheet. */
export const c = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(" ").split(" ").map((n) => styles[n]).filter(Boolean).join(" ");

/** A 390 by 844 phone with the app in it. Anything the app doesn't have goes in `after`. */
export function Phone({ label, children, after }: { label: string; children: ReactNode; after?: ReactNode }) {
  return (
    <section aria-label={label} className="mx-auto w-full max-w-[390px]">
      <div className={`${inter.variable} ${bricolage.variable} ${c("phone")} ring-1 ring-black/10 dark:ring-white/15`}>{children}</div>
      {after && <div className="mt-4 flex flex-wrap gap-2">{after}</div>}
    </section>
  );
}

/** A control for the demo itself, so it looks like the page and not like the app. */
export const Outside = ({ children, onClick }: { children: ReactNode; onClick: () => void }) => (
  <button type="button" onClick={onClick} className="min-h-11 flex-1 rounded-lg border border-site-strong px-3 text-sm font-semibold text-site-ink transition-colors hover:bg-site-raised">{children}</button>
);

/* ── Icons ── */

const PATHS = {
  close: "M6 6l12 12M18 6L6 18",
  alert: "M12 4L2.8 20h18.4zM12 10v4.5M12 17.4v.1",
  check: "M5 12.5l4.5 4.5L19 7.5",
  minus: "M6 12h12",
  plus: "M12 5v14M5 12h14",
  back: "M19 12H5M11 6l-6 6 6 6",
  next: "M9.5 6l6 6-6 6",
  up: "M12 19V5M6 11l6-6 6 6",
  down: "M6 9.5l6 6 6-6",
  "move-down": "M12 5v14M6 13l6 6 6-6",
  progress: "M5 20v-7M12 20V4M19 20v-11",
  today: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M7.5 12a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0M12 12v.01",
  routines: "M9 6h11M9 12h11M9 18h11M4.5 6v.01M4.5 12v.01M4.5 18v.01",
  archive: "M3 5h18v4H3zM5 9v10h14V9M10 13h4",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",
  search: "M4.5 11a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0M16 16l4.5 4.5",
  bulb: "M9 18h6M10 21h4M8.5 14.5a6 6 0 1 1 7 0c-.6.5-1 1.2-1 2v1.5h-5v-1.5c0-.8-.4-1.5-1-2z",
  flame: "M12 3c.5 3.5 5.5 5.5 5.5 11a5.5 5.5 0 0 1-11 0c0-2.5 1.5-4 2.5-5.5.5 1.5 1 2 2 2.5C11.5 8.5 10.5 6 12 3z",
  trophy: "M8 4h8v6a4 4 0 0 1-8 0zM8 5H4.5c0 3 1 5 3.7 5.3M16 5h3.5c0 3-1 5-3.7 5.3M12 14v4M8.5 20h7",
  lock: "M8 10.5h8a2.5 2.5 0 0 1 2.5 2.5v4.5a2.5 2.5 0 0 1-2.5 2.5H8a2.5 2.5 0 0 1-2.5-2.5V13A2.5 2.5 0 0 1 8 10.5M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5",
  settings: "M4 7h9M17 7h3M4 17h3M11 17h9M12.8 7a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0M6.800 17a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0",
  music: "M9 18V5l11-2v13M4 18a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M15 16a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0",
  sports: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M3 12h18M12 3v18M5.6 5.6c3.5 3.5 3.5 9.3 0 12.8M18.4 5.6c-3.5 3.5-3.5 9.3 0 12.8",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14",
  study: "M12 6.5C10 5 7 4.5 3.5 4.5v13.5c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2V4.5C17 4.5 14 5 12 6.5zM12 6.5V20",
  fitness: "M7 12h10M4.5 8.5v7M7.5 6.5v11M16.5 6.5v11M19.5 8.5v7M2.5 11v2M21.5 11v2",
  own: "M4 20l1-4.5L16 4.5l3.5 3.5-11 11zM14 6.5l3.5 3.5",
};
export type IconName = keyof typeof PATHS;
export const Icon = ({ name, className }: { name: IconName; className?: string }) => <svg className={c("icon", className)} viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[name]} /></svg>;

/** A ring for Unranked, a starred medal from Bronze up. */
export function Medal({ rank }: { rank: Rank }) {
  return (
    <svg className={c("icon icon-lg")} style={{ color: RANK_COLORS[rank] }} viewBox="0 0 24 24" aria-hidden="true">
      {rank === "Unranked" ? <circle cx="12" cy="12" r="8" strokeDasharray="3 3.3" /> : (
        <>
          <path d="M8.5 3l2 5M15.5 3l-2 5" /><circle cx="12" cy="14.5" r="6.5" fill="currentColor" />
          <path d="M12 11l1.05 2.2 2.4.3-1.75 1.65.45 2.35L12 16.35 9.85 17.5l.45-2.35-1.75-1.65 2.4-.3z" fill="#18191B" stroke="none" />
        </>
      )}
    </svg>
  );
}

/* ── The target from the logo ── */

const Drawing = ({ size, half = 40, children }: { size: number; half?: number; children: ReactNode }) => (
  <svg className={c("target-art")} width={size} height={size} viewBox={`0 0 ${half * 2} ${half * 2}`} aria-hidden="true"><g transform={`translate(${half} ${half})`}>{children}</g></svg>
);
const Mark = () => <circle r="2.6" className={c("dart-mark")} />;
const Dart = ({ scale = 1, thrown }: { scale?: number; thrown?: boolean }) => (
  <g className={c("dart", thrown && "m-throw")}><g transform={`scale(${scale})`}>
    <path className={c("dart-edge")} d="M0 0L15 -15M11 -11V-19L19 -27V-19H27L19 -11Z" />
    <path className={c("dart-shaft")} d="M0 0L15 -15" />
    <path className={c("dart-flight")} d="M11 -11V-19L19 -27V-19H27L19 -11Z" />
  </g></g>
);
type Spot = { x: number; y: number };
const spotStyle = ({ x, y }: Spot): CSSProperties => ({ transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)` });

// Where darts land: closer to the middle the better the result was.
const SPREAD = [0.5, 0.9, 0.35, 1, 0.7, 0.45, 0.85, 0.2, 0.95, 0.6];
const at = (turns: number, distance: number): Spot => ({ x: Math.cos(turns * 2 * Math.PI) * distance, y: Math.sin(turns * 2 * Math.PI) * distance });
const direction = (i: number) => (i * 0.381966) % 1;
const reach = (accuracy: number) => 6 + 17 * (1 - accuracy);

function spotOf(r: Result | undefined, i: number): Spot | null {
  if (!r || r.status === "skipped") return null;
  const score = r.actual.tries ? r.actual.hits! / r.actual.tries : r.status === "complete" ? 1 : 0.5;
  return at(direction(i), score === 1 ? 6 * SPREAD[i % 10] : reach(score));
}

/** Where a session is: a piece of the ring per exercise, and a dart mark for each one done. */
export function SessionTarget({ results, index, thrown, opening }: { results: (Result | undefined)[]; index: number; thrown: number | null; opening: boolean }) {
  const n = results.length;
  const gap = n === 1 ? 0 : Math.min(0.25, n / 50);
  const piece = (i: number, r: number, cls: string) => <circle key={`${cls}${i}`} r={r} className={c(cls)} pathLength={n} strokeDasharray={`${1 - gap} ${n}`} strokeDashoffset={-(i + gap / 2)} transform="rotate(-90)" />;
  const spots = results.map(spotOf);
  return (
    <Drawing size={88}>
      {results.map((_, i) => piece(i, 31, "ring ring-track"))}
      {results.map((_, i) => spots[i] && piece(i, 31, "ring ring-done"))}
      {piece(index, 38, "ring-now")}
      <circle r="26" className={c("white", opening && "m-grow")} />
      <circle r="16" className={c("red", opening && "m-grow")} />
      {spots.map((s, i) => s && <g key={i} style={spotStyle(s)}><Mark />{i === thrown && <Dart scale={0.75} thrown />}</g>)}
    </Drawing>
  );
}

/** Hits and misses. The group of hits moves in as accuracy goes up. The newest one is the dart. */
export function TriesTarget({ hits, last }: { hits: number; last: boolean[] }) {
  const misses = last.length - hits;
  const size = last.length ? reach(hits / last.length) : 0;
  const newest = (n: number) => Array.from({ length: Math.min(n, 10) }, (_, i) => n - Math.min(n, 10) + i);
  const hit = last[last.length - 1];
  const marks = [
    ...newest(hits).map((i) => ({ key: `hit-${i}`, spot: at(direction(i), SPREAD[i % 10] * size), dart: hit === true && i === hits - 1 })),
    ...newest(misses).map((i) => ({ key: `miss-${i}`, spot: at(direction(i) + 0.13, 31), dart: hit === false && i === misses - 1 })),
  ].sort((a, b) => Number(a.dart) - Number(b.dart));
  return (
    <Drawing size={112}>
      <circle r="36" className={c("red")} /><circle r="26" className={c("white")} /><circle r="16" className={c("red")} />
      {marks.map((m) => <g key={m.key} className={c("grouped")} style={spotStyle(m.spot)}><Mark />{m.dart && <Dart scale={0.75} thrown />}</g>)}
    </Drawing>
  );
}

/** The logo. Finishing a session throws its dart. */
export const Logo = ({ size, half = 40, thrown }: { size: number; half?: number; thrown?: boolean }) => (
  <Drawing size={size} half={half}><circle r="36" className={c("red")} /><circle r="26" className={c("white")} /><circle r="16" className={c("red")} />{half === 36 ? <MarkDart /> : <Dart thrown={thrown} />}</Drawing>
);
// In the logo itself the dart has no light edge.
const MarkDart = () => <><path d="M0 0L15 -15" className={c("dart-shaft")} strokeLinecap="round" /><path d="M11 -11V-19L19 -27V-19H27L19 -11Z" className={c("dart-flight")} strokeLinejoin="round" /></>;

/* ── Building blocks ── */

export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

type BtnProps = { kind?: "primary" | "secondary" | "quiet" | "danger"; icon?: IconName; cls?: string; children: ReactNode } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;
export const Btn = ({ kind = "secondary", icon, cls, children, ...rest }: BtnProps) => (
  <button type="button" {...rest} className={c("btn", `btn-${kind}`, cls)}>{icon && <Icon name={icon} />}<span>{children}</span></button>
);
export const IconBtn = ({ icon, label, cls = "icon-btn", ...rest }: { icon: IconName; label: string; cls?: string } & ButtonHTMLAttributes<HTMLButtonElement>) => <button type="button" aria-label={label} {...rest} className={c(cls)}><Icon name={icon} /></button>;

export const SectionHead = ({ children, action }: { children: ReactNode; action?: ReactNode }) => <div className={c("section-head")}><h4>{children}</h4>{action}</div>;
export const Note = ({ children }: { children: ReactNode }) => <p className={c("section-note")}>{children}</p>;
export const Empty = ({ text, children }: { text: string; children?: ReactNode }) => <div className={c("empty")}><p>{text}</p>{children}</div>;
export const RowText = ({ title, notes, children }: { title: string; notes?: (string | false | undefined)[]; children?: ReactNode }) => (
  <span className={c("row-text")}><span className={c("row-title")}>{title}</span>{notes?.filter(Boolean).map((n, i) => <span key={i} className={c("row-note")}>{n}</span>)}{children}</span>
);
export const Stat = ({ value, label, icon }: { value: ReactNode; label: string; icon?: ReactNode }) => <div className={c("stat")}>{icon}<strong>{value}</strong><span>{label}</span></div>;

export function Field({ label, hint, children }: { label: string; hint?: string; children: (id: string) => ReactNode }) {
  const id = useId();
  return <div className={c("field")}><label htmlFor={id}>{label}</label>{children(id)}{hint && <p className={c("field-hint")}>{hint}</p>}</div>;
}
export const TextField = ({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) => (
  <Field label={label}>{(id) => <input id={id} type="text" autoComplete="off" maxLength={60} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />}</Field>
);
export const NoteField = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
  <Field label={label}>{(id) => <textarea id={id} rows={2} maxLength={300} value={value} onChange={(e) => onChange(e.target.value)} />}</Field>
);
/** Kept as typed, so a field can be empty while someone changes it. */
export const NumberField = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
  <Field label={label}>{(id) => <input id={id} type="number" inputMode="numeric" min={0} step={1} value={value} onChange={(e) => onChange(e.target.value)} />}</Field>
);
export const SelectField = ({ label, value, options, onChange }: { label: string; value: string; options: [string, string][]; onChange: (v: string) => void }) => (
  <Field label={label}>{(id) => <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>{options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}</select>}</Field>
);
export const Problem = ({ children }: { children?: string }) => <div role="alert">{children && <p className={c("form-error")}><Icon name="alert" />{children}</p>}</div>;

export const Chips = <T extends string | number>({ label, options, value, onPick, showLabel = true }: { label: string; options: [T, string][]; value: T | null; onPick: (v: T) => void; showLabel?: boolean }) => (
  <div className={c("field")}>
    {showLabel && <p className={c("field-label")}>{label}</p>}
    <div className={c("chip-row")} role="group" aria-label={label}>{options.map(([v, text]) => <button key={v} type="button" className={c("chip")} aria-pressed={v === value} onClick={() => onPick(v)}>{text}</button>)}</div>
  </div>
);

const PRESETS: [string, number[]][] = [["Every day", [0, 1, 2, 3, 4, 5, 6]], ["Weekdays", [0, 1, 2, 3, 4]], ["3 a week", [0, 2, 4]], ["Weekends", [5, 6]]];
const sorted = (days: number[]) => [...days].sort((a, b) => a - b);
export function DayPicker({ days, onChange }: { days: number[]; onChange: (days: number[]) => void }) {
  return (
    <div className={c("day-picker")} role="group" aria-label="Practice days">
      <div className={c("chip-row")}>{PRESETS.map(([label, set]) => <button key={label} type="button" className={c("chip")} aria-pressed={String(sorted(days)) === String(set)} onClick={() => onChange(set)}>{label}</button>)}</div>
      <div className={c("day-row")}>{DAYS.map((d, i) => <button key={d} type="button" className={c("day-btn")} aria-pressed={days.includes(i)} onClick={() => onChange(days.includes(i) ? days.filter((x) => x !== i) : sorted([...days, i]))}>{d}</button>)}</div>
    </div>
  );
}
export function daysText(days: number[]) {
  const preset = PRESETS.find(([, d]) => String(d) === String(sorted(days)));
  return preset && preset[0] !== "3 a week" ? preset[0] : sorted(days).map((d) => DAYS[d]).join(", ");
}

/** A bottom sheet. It covers the phone, not the page, so the page stays usable around it. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.focus({ preventScroll: true }), []);
  return (
    <div className={c("sheet-overlay m-fade")} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={box} role="dialog" aria-label={title} tabIndex={-1} className={c("bottom-sheet m-rise")} onKeyDown={(e) => e.key === "Escape" && onClose()}>
        <div className={c("bottom-sheet-header")}><h4 className={c("bottom-sheet-title")}>{title}</h4><IconBtn icon="close" label="Close" onClick={onClose} /></div>
        <div className={c("bottom-sheet-body")}>{children}</div>
      </div>
    </div>
  );
}

/* ── Data ── */

// Days are counted from Monday of the demo's week, January 4, 2027, so -7 is the Monday before. Today is its Friday.
export const TODAY = 4;
export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const DAY_LONG = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const dateOf = (day: number, o: Intl.DateTimeFormatOptions) => new Date(Date.UTC(2027, 0, 4 + day)).toLocaleDateString("en-US", { ...o, timeZone: "UTC" });
export const fullDate = (day: number) => dateOf(day, { month: "short", day: "numeric", year: "numeric" });
export const shortDate = (day: number) => dateOf(day, { month: "short", day: "numeric" });
export const monthOf = (day: number) => dateOf(day, { month: "long", year: "numeric" });
export const ago = (day: number) => (day === TODAY ? "Just now" : day === TODAY - 1 ? "Yesterday" : TODAY - day < 6 ? `${TODAY - day} days ago` : fullDate(day));

export type Exercise = { name: string; note: string; skill: string; subject: string };
/** What a routine asks for. These sit on the routine's entry, so one exercise can be tracked differently in each routine. */
export type Metrics = { time?: number; up?: boolean; reps?: number; sets?: number; goal?: number; until?: boolean };
export type Entry = { id: string; ex: string; m: Metrics };
export type Routine = { id: string; name: string; note: string; days: number[]; since: number; entries: Entry[]; archived?: boolean };
export type Status = "complete" | "partial" | "skipped";
export type Actual = { secs?: number; reps?: number; sets?: number; hits?: number; tries?: number };
export type Result = { entry: string; ex: string; order: number; status: Status; actual: Actual; notes?: string; edited?: boolean };
export type Live = { total: number; run: number; sets: number; reps: number; totalReps: number; last: boolean[]; status: "complete" | "partial" | null; notes: string };
export type Session = { id: string; routine: string; name: string; day: number; results: Result[]; done: boolean; at?: string; live?: Record<string, Live> };
export type Data = { exercises: Exercise[]; routines: Routine[]; sessions: Session[]; unlocked: string[] };

export const STATUS: Record<Status, string> = { complete: "Done", partial: "Partial", skipped: "Skipped" };
export const uid = (() => { let n = 0; return (kind: string) => `${kind}-${++n}`; })();

/* ── What counts ── */

const weekOf = (day: number) => Math.floor(day / 7);
export const finished = (d: Data) => d.sessions.filter((s) => s.done);
export const activeRoutines = (d: Data) => d.routines.filter((r) => !r.archived);

/** Each planned day matched with what was finished this week. Something done on another day covers the earliest one still open. */
export function planWeek(routines: Routine[], sessions: Session[]) {
  const days = DAYS.map(() => ({ planned: 0, done: 0 }));
  const week = sessions.filter((s) => s.done && weekOf(s.day) === 0);
  let counted = 0;
  for (const r of routines) {
    const mine = week.filter((s) => s.routine === r.id);
    const open = sorted(r.days).filter((d) => d >= r.since || mine.some((s) => s.day === d));
    for (const d of open) days[d].planned++;
    const spare = mine.filter((s) => {
      if (!open.includes(s.day)) return true;
      open.splice(open.indexOf(s.day), 1);
      days[s.day].done++;
      counted++;
      return false;
    });
    for (let i = 0; i < spare.length && open.length > 0; i++) { days[open.shift()!].done++; counted++; }
  }
  const sum = (list: typeof days, key: "planned" | "done") => list.reduce((n, d) => n + d[key], 0);
  const before = days.slice(0, TODAY);
  const planned = sum(days, "planned");
  const missed = sum(before, "planned") - sum(before, "done");
  return {
    days: days.map((d, i) => ({ ...d, status: (d.planned === 0 ? "none" : d.done >= d.planned ? "done" : i < TODAY ? "missed" : "ahead") as "none" | "done" | "missed" | "ahead" })),
    planned, done: counted, missed, left: planned - counted - missed, extra: week.length - counted,
  };
}
export const dueToday = (d: Data) => activeRoutines(d).filter((r) => { const day = planWeek([r], d.sessions).days[TODAY]; return day.planned > day.done; });

export function streak(d: Data) {
  const on = new Set(finished(d).map((s) => s.day));
  let day = on.has(TODAY) ? TODAY : TODAY - 1;
  let n = 0;
  while (on.has(day--)) n++;
  return n;
}
export function bestStreak(d: Data) {
  const on = new Set(finished(d).map((s) => s.day));
  return Math.max(0, ...[...on].map((day) => { let n = 0; while (on.has(day + n)) n++; return n; }));
}
/** Sessions in each of the last eight weeks, oldest first. */
export const weeks = (d: Data) => Array.from({ length: 8 }, (_, i) => ({ start: (i - 7) * 7, sessions: finished(d).filter((s) => weekOf(s.day) === i - 7).length }));

export type Rank = "Unranked" | "Bronze" | "Silver" | "Gold";
const RANKS: [Rank, number][] = [["Unranked", 0], ["Bronze", 20], ["Silver", 50], ["Gold", 100]];
export const RANK_COLORS: Record<Rank, string> = { Unranked: "#B0B4BA", Bronze: "#cd7f32", Silver: "#a8a9ad", Gold: "#ffd700" };
const subjectsOf = (d: Data, s: Session) => s.results.map((r) => d.exercises.find((e) => e.name === r.ex)?.subject).filter((x): x is string => !!x);
/** Ranks count finished sessions in a subject, never minutes. */
export function rankOf(d: Data, subject: string) {
  const count = finished(d).filter((s) => subjectsOf(d, s).includes(subject)).length;
  const i = RANKS.findLastIndex(([, from]) => count >= from);
  const [next, need] = RANKS[i + 1] ?? RANKS[i];
  return { count, rank: RANKS[i][0], next, need, percent: Math.round(((count - RANKS[i][1]) / (need - RANKS[i][1] || 1)) * 100) };
}
/** The subjects this session, just finished, took to a new rank. */
export const newRanks = (d: Data, s: Session) => [...new Set(subjectsOf(d, s))].map((subject) => ({ subject, ...rankOf(d, subject) })).filter((r) => r.rank !== "Unranked" && RANKS.some(([, from]) => from === r.count));
export function mainSubject(d: Data, s: Session) {
  const all = subjectsOf(d, s);
  return [...new Set(all)].sort((a, b) => all.filter((x) => x === b).length - all.filter((x) => x === a).length)[0];
}

export type Milestone = { id: string; label: string; note: string; progress: (d: Data) => [number, number] | null };
const sessionsTo = (n: number) => (d: Data): [number, number] => [finished(d).length, n];
export const MILESTONES: Milestone[] = [
  { id: "first", label: "First session", note: "Finish your first practice session", progress: sessionsTo(1) },
  { id: "five", label: "5 sessions", note: "Finish 5 practice sessions", progress: sessionsTo(5) },
  { id: "ten", label: "10 sessions", note: "Finish 10 practice sessions", progress: sessionsTo(10) },
  { id: "hundred", label: "100 exercises", note: "Do 100 exercises, all sessions counted", progress: (d) => [d.sessions.flatMap((s) => s.results).filter((r) => r.status === "complete").length, 100] },
  { id: "again", label: "Routine ×5", note: "Finish the same routine 5 times", progress: (d) => [Math.max(0, ...d.routines.map((r) => finished(d).filter((s) => s.routine === r.id).length)), 5] },
  { id: "week", label: "Full week", note: "Finish every session you planned in a week (at least 2)", progress: (d) => { const w = planWeek(activeRoutines(d), d.sessions); return w.planned >= 2 ? [w.done, w.planned] : null; } },
];
/** Once reached, a milestone stays reached. */
export const unlock = (d: Data): Data => ({ ...d, unlocked: MILESTONES.filter((m) => { const p = m.progress(d); return d.unlocked.includes(m.id) || (p && p[0] >= p[1]); }).map((m) => m.id) });

/* ── How long, how much ── */

export function duration(secs: number) {
  const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = Math.round(secs % 60);
  if (h) return m ? `${h} hr ${m} min` : `${h} hr`;
  if (m) return s ? `${m} min ${s} sec` : `${m} min`;
  return `${s} sec`;
}
export const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
export const secondsIn = (s: Session) => s.results.reduce((n, r) => n + (r.actual.secs ?? 0), 0);
/** "15 min · 3 exercises", with + when some of them aren't timed. */
export function sizeOf(r: Routine) {
  const secs = r.entries.reduce((n, { m }) => n + (m.time ?? 0) * (m.sets ?? 1), 0);
  const more = r.entries.some((e) => !e.m.time);
  return [secs > 0 && `${Math.max(1, Math.round(secs / 60))}${more ? "+" : ""} min`, r.entries.length ? plural(r.entries.length, "exercise") : "No exercises yet"].filter(Boolean).join(" · ");
}
/** One line for what a routine asks for. */
export function targetText(m: Metrics) {
  let text = [m.time !== undefined && (m.time ? duration(m.time) : "Open timer"), m.reps && plural(m.reps, "rep")].filter(Boolean).join(", ");
  if (m.sets) text = text ? `${text} × ${plural(m.sets, "set")}` : plural(m.sets, "set");
  return [text, m.goal && (m.until ? `until ${m.goal} hits` : `${m.goal} tries`)].filter(Boolean).join(" · ") || "Nothing to track";
}
/** One line for what was recorded. */
export function resultText(a: Actual) {
  const parts: string[] = [];
  if (a.secs !== undefined) parts.push(duration(a.secs));
  if (a.reps !== undefined) parts.push(plural(a.reps, "rep"));
  if (a.sets !== undefined && (a.sets > 0 || !parts.length)) parts.push(plural(a.sets, "set"));
  if (a.tries !== undefined) parts.push(`${a.hits} of ${a.tries} hit`);
  return parts.join(" · ");
}
export function tally(results: Result[]) {
  const words: Record<Status, string> = { complete: "done", partial: "partial", skipped: "skipped" };
  return (Object.keys(words) as Status[]).map((s) => [results.filter((r) => r.status === s).length, words[s]] as const).filter(([n]) => n).map(([n, w]) => `${n} ${w}`).join(", ");
}

const MEASURES: { of: (a: Actual) => number | null; say: (n: number) => string }[] = [
  { of: (a) => (a.tries ? Math.round((a.hits! / a.tries) * 100) : null), say: (n) => `${n}%` },
  { of: (a) => a.reps || null, say: (n) => plural(n, "rep") },
  { of: (a) => a.secs || null, say: duration },
  { of: (a) => a.sets || null, say: (n) => plural(n, "set") },
];
/** How one exercise is going: the most telling number that was recorded, oldest first. Null when there's nothing yet. */
export function trend(d: Data, ex: string) {
  const all = finished(d).flatMap((s) => s.results.filter((r) => r.ex === ex && r.status !== "skipped").map((r) => ({ day: s.day, session: s.id, actual: r.actual, status: r.status }))).sort((a, b) => a.day - b.day);
  if (!all.length) return null;
  const last = all[all.length - 1];
  const measure = MEASURES.find((m) => m.of(last.actual) !== null) ?? MEASURES.find((m) => all.some((r) => m.of(r.actual) !== null));
  const points = measure ? all.flatMap((r) => { const value = measure.of(r.actual); return value === null ? [] : [{ day: r.day, value }]; }) : [];
  const values = points.map((p) => p.value);
  return { all, lastDay: last.day, points, say: measure?.say ?? String, latest: values.at(-1) ?? null, best: Math.max(...values), first: values[0] };
}

/* ── One exercise of a live session ── */

export const fresh = (): Live => ({ total: 0, run: 0, sets: 0, reps: 0, totalReps: 0, last: [], status: null, notes: "" });
export const fromResult = (r: Result): Live => ({
  ...fresh(), total: r.actual.secs ?? 0, sets: r.actual.sets ?? 0, totalReps: r.actual.reps ?? 0, status: r.status === "skipped" ? null : r.status, notes: r.notes ?? "",
  last: Array.from({ length: r.actual.tries ?? 0 }, (_, i) => i < r.actual.hits!),
});
export const hitsIn = (s: Live) => s.last.filter(Boolean).length;
export const countsDown = (m: Metrics) => !!m.time && !m.up;
/** With reps, a set is finished by its reps. Without, by the timer. */
export const timedSets = (m: Metrics) => m.time !== undefined && !!m.sets && !m.reps;
const bank = (s: Live): Live => ({ ...s, total: s.total + s.run, run: 0 });
export const rings = (m: Metrics, seconds: number) => countsDown(m) && seconds >= m.time!;
export function runTo(m: Metrics, s: Live, seconds: number): Live {
  if (!rings(m, seconds)) return { ...s, run: seconds };
  const done = bank({ ...s, run: m.time! });
  return timedSets(m) ? { ...done, sets: done.sets + 1 } : done;
}
export const addSet = (m: Metrics, s: Live): Live => ({ ...(timedSets(m) ? bank(s) : s), sets: s.sets + 1, totalReps: s.totalReps + (m.reps ? m.reps - s.reps : 0), reps: m.reps ? 0 : s.reps });
export const removeSet = (m: Metrics, s: Live): Live => (s.sets ? { ...s, sets: s.sets - 1, totalReps: m.reps ? Math.max(s.reps, s.totalReps - m.reps) : s.totalReps } : s);
/** The last rep of a set starts the next one. */
export function addRep(m: Metrics, s: Live): Live {
  const next = { ...s, reps: s.reps + 1, totalReps: s.totalReps + 1 };
  return m.sets && next.reps >= m.reps! ? { ...next, reps: 0, sets: s.sets + 1 } : next;
}
export function removeRep(m: Metrics, s: Live): Live {
  if (!s.totalReps) return s;
  if (m.sets && !s.reps) return s.sets ? { ...s, sets: s.sets - 1, reps: m.reps! - 1, totalReps: s.totalReps - 1 } : s;
  return { ...s, reps: Math.max(0, s.reps - 1), totalReps: s.totalReps - 1 };
}
export const entered = (s: Live) => s.total + s.run + s.sets + s.totalReps + s.last.length > 0 || !!s.notes.trim();

/** The session with one exercise recorded. Skipped without starting it, an exercise has no numbers, not zeros. */
export function record(session: Session, e: Entry, order: number, s: Live, status: Status = s.status ?? (entered(s) ? "complete" : "skipped")): Session {
  const actual: Actual = status === "skipped" && !entered(s) ? {} : {
    ...(e.m.time !== undefined && { secs: s.total + s.run }), ...(e.m.reps && { reps: s.totalReps }), ...(e.m.sets && { sets: s.sets }), ...(e.m.goal && { hits: hitsIn(s), tries: s.last.length }),
  };
  const result: Result = { entry: e.id, ex: e.ex, order, status, actual, notes: s.notes.trim() || undefined };
  return { ...session, results: [...session.results.filter((r) => r.entry !== e.id), result].sort((a, b) => a.order - b.order) };
}
export const practiced = (s: Session) => s.results.filter((r) => r.status !== "skipped");

