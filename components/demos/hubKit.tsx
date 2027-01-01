"use client";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { useEffect, useId, useState } from "react";
import type { ComponentPropsWithRef, CSSProperties, FormEvent, ReactNode } from "react";
import AppMark from "@/components/ui/AppMark";

// The Hub app's screens, for its demos: the same layout, sizes, fonts and words as the app (hub: app/src/App.tsx,
// components/ui.tsx, screens and tailwind.config.js). When the app changes, change these to match.
// Everything is scripted with made-up names. Nothing signs in or sends anything.

const inter = Inter({ subsets: ["latin"], variable: "--font-hub", preload: false });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-hub-display", preload: false });

export const display = "font-[family-name:var(--font-hub-display)] font-extrabold";
export const small = "text-[13px] leading-[18px]";
export const muted = "text-[#b0b4ba]";
const capStyle = `text-[11px] font-bold uppercase leading-4 tracking-[0.06em] ${muted}`;
export const cardStyle = "rounded-[22px] border border-[#363a3f] bg-[#18191b]";
/** A line between rows. */
export const ruled = "border-t border-[#363a3f] first:border-t-0";

/* ── Around the phone ── */

/** A 390 by 844 phone with the app in it. Anything the app doesn't have goes outside, in `before` and `after`. */
export function Phone({ label, children, before, after }: { label: string; children: ReactNode; before?: ReactNode; after?: ReactNode }) {
  return (
    <section aria-label={label} className="mx-auto w-full max-w-[390px]">
      {before && <div className="mb-4">{before}</div>}
      <div className={`${inter.variable} ${bricolage.variable} hbd relative flex aspect-[390/844] w-full flex-col overflow-hidden rounded-[32px] bg-[#111113] font-[family-name:var(--font-hub)] text-[15px] leading-[22px] tracking-normal text-[#edeef0] antialiased ring-1 ring-black/10 [color-scheme:dark] dark:ring-white/15`}>
        <style>{`
          .hbd { --spring: cubic-bezier(.2, 1.2, .4, 1) }
          @keyframes hbd-beat { 35% { transform: scale(1.35) } }
          @keyframes hbd-deeper { from { opacity: 0; transform: translateX(28px) } }
          @keyframes hbd-rise { from { opacity: 0; transform: translateY(32px) } }
          @keyframes hbd-tab { from { opacity: 0; transform: scale(.98) } }
          @keyframes hbd-land { from { transform: scale(.7) } }
          .hbd-beat circle { transform-box: fill-box; transform-origin: center; animation: hbd-beat .34s cubic-bezier(.2, 0, 0, 1) }
          .hbd-deeper { animation: hbd-deeper .24s cubic-bezier(.2, 0, 0, 1) }
          .hbd-rise { animation: hbd-rise .32s var(--spring) }
          .hbd-tab { animation: hbd-tab .18s cubic-bezier(.2, 0, 0, 1) }
          .hbd-land { animation: hbd-land .32s var(--spring) }
          .hbd-page { scrollbar-width: none }
          .hbd-page::-webkit-scrollbar { display: none }
          .hbd :focus-visible { outline: 2px solid #70b8ff; outline-offset: 2px }
          .hbd .hbd-page:focus-visible { outline-offset: -2px }
          .hbd input:focus-visible { outline: none }
          .hbd ::placeholder { color: #b0b4ba; opacity: 1 }
          @media (prefers-reduced-motion: reduce) { .hbd-beat circle, .hbd-deeper, .hbd-rise, .hbd-tab, .hbd-land { animation: none } }
        `}</style>
        {children}
      </div>
      {after && <div className="mt-4">{after}</div>}
    </section>
  );
}

/** A control for the demo itself, so it looks like the page and not like the app. */
export function Outside({ pressed, main, className = "", ...rest }: ComponentPropsWithRef<"button"> & { pressed?: boolean; main?: boolean }) {
  const look = main ? "border-site-action bg-site-action text-site-onaction" : pressed ? "border-site-accent bg-site-tint text-site-ink" : "border-site-strong text-site-ink enabled:hover:bg-site-raised";
  return <button type="button" aria-pressed={pressed} className={`min-h-11 flex-1 scroll-mb-32 scroll-mt-48 rounded-lg border px-2 py-2 text-sm font-semibold leading-snug transition-colors disabled:opacity-50 ${look} ${className}`} {...rest} />;
}
export const OutsideLabel = ({ children }: { children: ReactNode }) => <p className="mb-1.5 text-xs font-medium text-site-muted">{children}</p>;

/* ── The app's building blocks ── */

const ICONS = {
  home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  habit: "M9 11l3 3 8-8M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h10",
  weight: "M3 17l6-6 4 4 8-8M15 7h6v6",
  progress: "M5 20v-6M12 20V4M19 20v-9",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  gear: "M12 8.8a3.2 3.2 0 1 0 0 6.4a3.2 3.2 0 1 0 0-6.4M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.8 1.17V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-2.9-1.08l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 3.1 14H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.08-2.9l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 10 3.1V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 2.8 1.18l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 20.9 10H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1",
  gym: "M6 7v10M3 10v4M18 7v10M21 10v4M6 12h12",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  bowl: "M3 11h18a9 9 0 0 1-18 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4",
  target: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8",
  check: "M5 12.5l4.5 4.5L19 7.5",
  plus: "M12 5v14M5 12h14",
  close: "M6 6l12 12M18 6L6 18",
  back: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  down: "M5 9l7 7 7-7",
  info: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 11v5M12 8h.01",
};
export type IconName = keyof typeof ICONS;
export const Icon = ({ name, size = 24, width = 2, className = "" }: { name: IconName; size?: number; width?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}><path d={ICONS[name]} /></svg>
);

export type HubApp = "brobot" | "freshprep" | "makeperfect" | "recipe-swipe";
export type Source = "hub" | Exclude<HubApp, "recipe-swipe">;
export const NAMES: Record<HubApp | "hub", string> = { hub: "Hub", brobot: "Brobot", freshprep: "FreshPrep", makeperfect: "MakePerfect", "recipe-swipe": "Recipe Swipe" };
/** Whose thing it is, in that app's colors. */
const SOURCE: Record<Source, { tile: string; fill: string; hero: string }> = {
  hub: { tile: "bg-[#0d2847] text-[#c2e6ff]", fill: "bg-[#70b8ff]", hero: "from-[#0d2847] border-[#363a3f]" },
  brobot: { tile: "bg-[#33255b] text-[#e2ddfe]", fill: "bg-[#baa7ff]", hero: "from-[#33255b] border-[#54478a]" },
  freshprep: { tile: "bg-[#193b2d] text-[#b1f1cb]", fill: "bg-[#3dd68c]", hero: "from-[#193b2d] border-[#28684a]" },
  makeperfect: { tile: "bg-[#360d0a] text-[#ee2e24]", fill: "bg-[#ee2e24]", hero: "from-[#360d0a] border-[#7a1a14]" },
};
export const Tile = ({ source, icon }: { source: Source; icon: IconName }) => (
  <span className={`grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[12px] ${SOURCE[source].tile}`}><Icon name={icon} size={20} /></span>
);

/** An app's launcher icon, cut to a circle as the Hub does. Recipe Swipe has no page on this site, so its icon is drawn here. */
export function AppIcon({ app, size = 40 }: { app: HubApp; size?: number }) {
  return (
    <span aria-hidden="true" className="grid shrink-0 place-items-center overflow-hidden rounded-full bg-[#1f2329]" style={{ width: size, height: size }}>
      {app === "recipe-swipe" ? (
        <svg width={size} height={size} viewBox="18 18 72 72">
          <rect x="18" y="18" width="72" height="72" fill="#331E0B" />
          <g transform="translate(54 54) scale(1.22) translate(-50.5 -53.5)">
            <rect x="40" y="35" width="28" height="38" rx="6" fill="#FF8A3D" transform="rotate(-20 54 84)" />
            <rect x="40" y="35" width="28" height="38" rx="6" fill="#ECEEED" transform="rotate(12 54 84)" />
            <g transform="rotate(12 54 84)">
              <path transform="translate(54 55) scale(0.95)" d="M-10 0H10A10 9 0 0 1-10 0Z" fill="#FF8A3D" stroke="#FF8A3D" strokeWidth="2" strokeLinejoin="round" />
              <path d="M50 49c0-3 3-3 3-6M57 49c0-3 3-3 3-6" stroke="#FF8A3D" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            </g>
          </g>
        </svg>
      ) : (
        // Brobot's mark has a frame that the circle cuts off.
        <span className={app === "brobot" ? "scale-[1.25]" : ""}><AppMark slug={app} size={size} /></span>
      )}
    </span>
  );
}

export const Cap = ({ children }: { children: ReactNode }) => <p className={capStyle}>{children}</p>;
export function Card({ title, children, className = "p-4" }: { title?: string; children: ReactNode; className?: string }) {
  return <div className={`${cardStyle} ${className}`}>{title && <h5 className={capStyle}>{title}</h5>}{children}</div>;
}
export const Hero = ({ source = "hub", className = "", children }: { source?: Source; className?: string; children: ReactNode }) => (
  <div className={`rounded-[28px] border bg-gradient-to-br ${SOURCE[source].hero} to-[#18191b] to-75% p-5 ${className}`}>{children}</div>
);

export function Button({ kind = "primary", compact, source = "hub", className = "", ...rest }: ComponentPropsWithRef<"button"> & { kind?: "primary" | "plain" | "danger" | "reward"; compact?: boolean; source?: Source }) {
  const look = {
    primary: `${SOURCE[source].fill} font-bold text-[#10120e]`,
    reward: "bg-[#ffca16] font-bold text-[#10120e]",
    plain: "border-[1.5px] border-[#696e77] font-semibold text-[#edeef0]",
    danger: "border-[1.5px] border-[#b54548] font-semibold text-[#ff9592]",
  }[kind];
  return <button type="button" className={`!rounded-[16px] px-4 active:opacity-80 ${compact ? "min-h-[48px] shrink-0" : "min-h-[52px] w-full"} ${look} ${className}`} {...rest} />;
}

/** A line in a list. With `onClick` the whole line opens something. `chevron` draws the arrow on a line that's only for show. */
export function Row({ lead, title, note, right, onClick, chevron = !!onClick }: { lead?: ReactNode; title: ReactNode; note?: ReactNode; right?: ReactNode; onClick?: () => void; chevron?: boolean }) {
  const shape = "flex w-full min-h-[56px] items-center gap-3 py-1.5 text-left";
  const inside = (
    <>
      {lead}
      <span className="min-w-0 flex-1 break-words">{title}{note && <span className={`block ${small} ${muted}`}>{note}</span>}</span>
      {right}
      {chevron && <Icon name="next" className={muted} />}
    </>
  );
  return <li className={ruled}>{onClick ? <button type="button" onClick={onClick} className={shape}>{inside}</button> : <div className={shape}>{inside}</div>}</li>;
}

export const Bar = ({ value, tone = "bg-[#70b8ff]", className = "" }: { value: number; tone?: string; className?: string }) => (
  <div aria-hidden="true" className={`h-2 overflow-hidden rounded-full bg-[#212225] ${className}`}>
    <div className={`h-full w-full rounded-full transition-transform duration-500 ease-out motion-reduce:transition-none ${tone}`} style={{ transform: `translateX(${(Math.max(0, Math.min(1, value)) - 1) * 100}%)` }} />
  </div>
);

/** A labeled input with its error underneath. */
export function Field({ label, note, error, unit, className = "", ...rest }: Omit<ComponentPropsWithRef<"input">, "children"> & { label: ReactNode; note?: string; error?: string | null; unit?: string }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-medium">{label}</label>
      <div className="relative">
        <input id={id} autoComplete="off" aria-invalid={!!error} aria-describedby={error || note ? `${id}-n` : undefined} className={`min-h-[50px] w-full !rounded-[12px] border-[1.5px] border-[#696e77] bg-[#212225] px-4 text-[#edeef0] focus:border-[#70b8ff] focus:outline-none ${unit ? "pr-14" : ""}`} {...rest} />
        {unit && <span aria-hidden="true" className={`absolute right-4 top-1/2 -translate-y-1/2 ${muted}`}>{unit}</span>}
      </div>
      {(error || note) && <p id={`${id}-n`} role={error ? "alert" : undefined} className={`mt-1.5 ${small} ${error ? "text-[#ff9592]" : muted}`}>{error || note}</p>}
    </div>
  );
}

/** "620" or "1,200", as the app reads it. */
export function parseKcal(text: string, min: number): { kcal: number } | { error: string } {
  const kcal = Math.round(Number(text.replace(/[,\s]|k?cal(ories)?$/gi, "")));
  if (!text.trim() || !Number.isFinite(kcal)) return { error: "Enter a number of calories" };
  return kcal < min || kcal > 10_000 ? { error: `Enter between ${num(min)} and 10,000` } : { kcal };
}
export const num = (n: number) => n.toLocaleString("en-US");
export const plural = (n: number, one: string) => `${num(n)} ${n === 1 ? one : `${one}s`}`;

/* ── The frame every screen has ── */

const NODES = [{ x: 38, y: 38, fill: "#baa7ff" }, { x: 70, y: 38, fill: "#3dd68c" }, { x: 38, y: 70, fill: "#ffa057" }, { x: 70, y: 70, fill: "#ee2e24" }];
const iconButton = "grid h-12 w-12 shrink-0 place-items-center !rounded-[16px]";

/** The bar on top. `day`: Today's, with the Hub's mark, which beats once when `beat` goes up. `inner`: a page with a way back. */
export function Header({ title, day, beat = 0, inner, onBack }: { title: string; day?: string; beat?: number; inner?: boolean; onBack?: () => void }) {
  return (
    <header className="flex min-h-[72px] shrink-0 items-center gap-1 border-b border-[#363a3f] bg-[#0f1e30] px-3">
      {inner && (onBack ? <button type="button" aria-label="Back" onClick={onBack} className={iconButton}><Icon name="back" /></button> : <span aria-hidden="true" className={iconButton}><Icon name="back" /></span>)}
      {day && (
        <span aria-hidden="true" className="mx-1 grid h-11 w-11 shrink-0 place-items-center">
          <svg key={beat} className={`overflow-visible ${beat ? "hbd-beat" : ""}`} width="38" height="38" viewBox="31 31 46 46" fill="none">
            {NODES.map((n) => <path key={n.fill} stroke="#70b8ff" strokeWidth="3.5" strokeLinecap="round" d={`M54 54L${n.x} ${n.y}`} />)}
            {NODES.map((n) => <circle key={n.fill} cx={n.x} cy={n.y} r="6" fill={n.fill} />)}
            <circle cx="54" cy="54" r="10" fill="#70b8ff" />
          </svg>
        </span>
      )}
      <div className="min-w-0 flex-1 px-1">
        <h4 className={`text-[24px] leading-[26.4px] tracking-[-0.025em] ${display}`}>{title}</h4>
        {day && <p className={`${small} ${muted}`}>{day}</p>}
      </div>
      {!inner && <><span aria-hidden="true" className={iconButton}><Icon name="grid" /></span><span aria-hidden="true" className={iconButton}><Icon name="gear" /></span></>}
    </header>
  );
}

/** The part that scrolls. */
export const Page = ({ label, children }: { label: string; children: ReactNode }) => (
  <div role="group" aria-label={label} tabIndex={0} className="hbd-page min-h-0 flex-1 overflow-y-auto overscroll-auto px-4 pb-[41px] pt-4">{children}</div>
);

const TABS = [["Today", "home"], ["Habits", "habit"], ["Weight", "weight"], ["Progress", "progress"]] as const;
/** The app's four tabs. Each demo is about one screen, so they're only there for the layout. */
export const Tabs = ({ at }: { at?: (typeof TABS)[number][0] }) => (
  <div aria-hidden="true" className="grid shrink-0 grid-cols-4 border-t border-[#363a3f] bg-[#18191b] px-1 pb-2 pt-1.5">
    {TABS.map(([name, icon]) => (
      <span key={name} className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[12px] leading-4 ${name === at ? "font-semibold" : muted}`}>
        <span className={`grid h-8 w-[52px] place-items-center rounded-full ${name === at ? "bg-[#0d2847] text-[#c2e6ff]" : ""}`}><Icon name={icon} /></span>{name}
      </span>
    ))}
  </div>
);

type ToastText = { text: string; undo?: () => void };
export function useToast() {
  const [toast, setToast] = useState<ToastText | null>(null);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(t);
  }, [toast]);
  const view = (
    <div role="status" className="pointer-events-none absolute inset-x-4 bottom-[88px] z-20">
      {toast && (
        <div className="hbd-rise pointer-events-auto flex min-h-[48px] items-center gap-3 rounded-[12px] border border-[#363a3f] bg-[#212225] py-1 pl-4 pr-1 shadow-xl">
          <span className={`min-w-0 flex-1 break-words py-1 ${small}`}>{toast.text}</span>
          {toast.undo && <button type="button" onClick={() => { toast.undo!(); setToast(null); }} className="min-h-[48px] px-4 font-bold text-[#70b8ff]">Undo</button>}
        </div>
      )}
    </div>
  );
  return { show: (text: string, undo?: () => void) => setToast({ text, undo }), view };
}

/** What the phone shows while another app opens: that app's icon, as Android does. */
export const Opening = ({ app }: { app: HubApp }) => (
  <div role="img" aria-label={`${NAMES[app]} is open`} className="grid flex-1 place-items-center bg-[#111113]"><span className="hbd-opening scroll-mb-6 scroll-mt-32"><AppIcon app={app} size={144} /></span></div>
);

/* ── Progress: This week and Goals (hub: screens/Week.tsx and screens/Goals.tsx) ── */

export type Metric = "calories" | "workouts" | "practice";
export type WeekNumbers = { workouts: number; practice: number; meals: number; within: number; logged: number };
type Reward = { id: number; name: string; metric: Metric; target: number; from: number; used: number };
export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const METRICS: { id: Metric; label: string; unit: string; does: string; rule: string }[] = [
  { id: "calories", label: "Calories", unit: "day", does: "within calories", rule: "A day counts once it’s over, if you logged at least half your goal and stayed within it." },
  { id: "workouts", label: "Workouts", unit: "workout", does: "done", rule: "Every workout you finish counts." },
  { id: "practice", label: "Practice", unit: "day", does: "practiced", rule: "Every day you practice counts." },
];
const AREAS = [
  { id: "workouts", label: "Workouts", of: 5, unit: "workouts", app: "brobot" },
  { id: "practice", label: "Practice sessions", of: 4, unit: "sessions", app: "makeperfect" },
  { id: "meals", label: "Meals eaten", of: 10, unit: "meals", app: "freshprep" },
] as const;
const shortDay = (days: number) => new Date(Date.UTC(2026, 10, 16 + days)).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/** `today`: days since the first Monday. `totals`: everything so far that could count toward a reward. */
export function Progress({ start, today, week, totals, goal, onGoal, offline }: {
  start: "week" | "goals"; today: number; week: WeekNumbers; totals: Record<Metric, number>; goal: number; onGoal: (kcal: number) => void; offline?: boolean;
}) {
  const [part, setPart] = useState(start);
  const [form, setForm] = useState<{ id?: number } | null>(null);
  const [rewards, setRewards] = useState<Reward[]>([{ id: 1, name: "Takeout night", metric: "calories", target: 5, from: 0, used: 0 }]);
  const toast = useToast();
  const change = (id: number, by: (r: Reward) => Reward) => setRewards((all) => all.map((r) => (r.id === id ? by(r) : r)));

  function save(r: Pick<Reward, "name" | "metric" | "target">) {
    if (form?.id) change(form.id, (old) => ({ ...old, ...r, from: old.metric === r.metric ? old.from : totals[r.metric] }));
    else setRewards((all) => [...all, { ...r, id: Math.max(0, ...all.map((x) => x.id)) + 1, from: totals[r.metric], used: 0 }]);
    toast.show(form?.id ? "Saved" : `Added ${r.name}`);
    setForm(null);
  }
  function remove(r: Reward) {
    setRewards((all) => all.filter((x) => x.id !== r.id));
    toast.show(`Removed ${r.name}`, () => setRewards((all) => [...all, r].sort((a, b) => a.id - b.id)));
    setForm(null);
  }
  function use(r: Reward) {
    change(r.id, (x) => ({ ...x, used: x.used + 1 }));
    toast.show(`Used ${r.name}`, () => change(r.id, (x) => ({ ...x, used: x.used - 1 })));
  }

  return (
    <>
      <Header title={form ? (form.id ? "Edit reward" : "Add reward") : "Progress"} inner={!!form} onBack={() => setForm(null)} />
      <Page key={form ? "form" : "page"} label={form ? "Reward" : "Progress"}>
        {form ? <RewardForm editing={rewards.find((r) => r.id === form.id)} onSave={save} onRemove={remove} /> : (
          <div className="space-y-3">
            <div role="group" aria-label="Progress part" className="flex rounded-[16px] border border-[#363a3f] bg-[#18191b] p-1">
              {(["week", "goals"] as const).map((p) => (
                <button key={p} type="button" aria-pressed={part === p} onClick={() => setPart(p)} className={`min-h-[48px] flex-1 !rounded-[12px] ${part === p ? "bg-[#0d2847] font-bold text-[#c2e6ff]" : `font-semibold ${muted}`}`}>{p === "week" ? "This week" : "Goals"}</button>
              ))}
            </div>
            <div key={part} className="hbd-tab space-y-3">
              {part === "week" ? <Week today={today} week={week} offline={offline} /> : (
                <>
                  <GoalField goal={goal} onGoal={onGoal} />
                  <Card className="px-4"><ul><Row chevron lead={<Tile source="hub" icon="weight" />} title="Target weight" note="Not set" /></ul></Card>
                  <Card title="Rewards">
                    <ul>{rewards.map((r) => <RewardLine key={r.id} reward={r} got={totals[r.metric] - r.from} onOpen={() => setForm({ id: r.id })} onUse={() => use(r)} />)}</ul>
                    <Button kind="plain" className="mt-3" onClick={() => setForm({})}>Add reward</Button>
                  </Card>
                  <Card title="Set in your apps" className="px-4 pb-1 pt-4">
                    <ul>{AREAS.map((a) => <Row key={a.id} chevron lead={<AppIcon app={a.app} />} title={`${a.label} a week`} note={`${a.of} ${a.unit}, set in ${NAMES[a.app]}`} />)}</ul>
                  </Card>
                </>
              )}
            </div>
          </div>
        )}
      </Page>
      <Tabs at={form ? undefined : "Progress"} />
      {toast.view}
    </>
  );
}

function Week({ today, week, offline }: { today: number; week: WeekNumbers; offline?: boolean }) {
  const day = today % 7;
  const monday = today - day;
  const met = AREAS.filter((a) => week[a.id] >= a.of).length;
  const any = AREAS.some((a) => week[a.id] > 0) || week.within > 0;
  const headline = !any ? "A fresh week" : met === AREAS.length ? "Every target reached" : met ? (met === 1 ? "One target reached" : `${met} targets reached`) : day < 3 ? "A steady start" : "Adding up";
  const facts = [`${week.workouts} of 5 workouts done`, week.logged ? `${week.within} of ${plural(week.logged, "day")} within calories` : ""].filter(Boolean);
  return (
    <>
      <div className="flex items-center justify-between">
        <span aria-hidden="true" className={iconButton}><Icon name="back" /></span>
        <p className="text-center"><span className="font-semibold">This week</span><span className={`block ${small} ${muted}`}>{shortDay(monday)} to {shortDay(monday + 6)}</span></p>
        <span aria-hidden="true" className={`${iconButton} opacity-30`}><Icon name="next" /></span>
      </div>
      {offline && <p className={`rounded-[16px] bg-[#212225] px-4 py-3 ${small}`}>Offline. Showing what was saved at 6:10 PM.</p>}
      <Hero>
        <Cap>{day ? "Monday to today" : "Today, the start of the week"}</Cap>
        <h5 className={`mt-1 text-[32px] leading-[34px] tracking-[-0.025em] ${display}`}>{headline}</h5>
        <p className="mt-2">{facts.join(" and ")}.</p>
      </Hero>
      <Card title="Weekly targets" className="px-4 pb-2 pt-4">
        <ul>
          {AREAS.map((a) => {
            const done = week[a.id];
            const note = [done >= a.of && "On target", a.id === "practice" && done > 0 && `${done * 25} min`].filter(Boolean).join(", ");
            return (
              <li key={a.id} className={`py-3 ${ruled}`}>
                <div className="flex items-baseline justify-between gap-3">
                  <span>{a.label}</span>
                  <span className="flex items-center gap-1 font-semibold tabular-nums">{done >= a.of && <Icon name="check" size={18} className="text-[#70b8ff]" />}<span data-count={a.id}>{done} of {a.of}</span></span>
                </div>
                <Bar value={done / a.of} className="mt-2" />
                {note && <p className={`mt-1.5 ${small} ${muted}`}>{note}</p>}
              </li>
            );
          })}
        </ul>
      </Card>
      <Card title="Also this week" className="px-4 pb-1 pt-4">
        <ul>
          <Line name="Days within calories" value={week.logged ? `${week.within} of ${week.logged}` : "No full days yet"} info="Counts days that are over, where you logged at least half your goal and stayed within it." />
          <Line name="Habits" value="None due yet" />
          <Line name="Weight" value="Not enough weigh-ins" info="How your 7-day average moved over a week. It needs a weigh-in in this week and one from a week or two before." />
        </ul>
      </Card>
    </>
  );
}

function Line({ name, value, info }: { name: string; value: string; info?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <li className={ruled}>
      <div className="flex min-h-[56px] items-center gap-1">
        <span>{name}</span>
        {info && <button type="button" aria-expanded={open} aria-label={`About ${name.toLowerCase()}`} onClick={() => setOpen(!open)} className={`grid h-12 w-12 shrink-0 place-items-center ${muted}`}><Icon name="info" size={18} /></button>}
        <span className="flex-1 text-right font-semibold tabular-nums">{value}</span>
      </div>
      {open && <p className={`pb-3 ${small} ${muted}`}>{info}</p>}
    </li>
  );
}

/** Saves when you leave it or press Enter. */
function GoalField({ goal, onGoal }: { goal: number; onGoal: (kcal: number) => void }) {
  const [text, setText] = useState(num(goal));
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  function commit() {
    if (text.trim() === num(goal)) return setError(null);
    const parsed = parseKcal(text, 1000);
    if ("error" in parsed) return setError(parsed.error);
    onGoal(parsed.kcal);
    setText(num(parsed.kcal));
    setSaved(true);
  }
  return (
    <Card>
      <Field label="Daily calories" unit="cal" inputMode="numeric" enterKeyHint="done" value={text} error={error} note={saved ? "Saved" : "Set here"}
        onChange={(e) => { setText(e.target.value); setError(null); setSaved(false); }} onBlur={commit} onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }} />
    </Card>
  );
}

function RewardLine({ reward: r, got, onOpen, onUse }: { reward: Reward; got: number; onOpen: () => void; onUse: () => void }) {
  const ready = Math.max(0, Math.floor(got / r.target) - r.used);
  const days = ready ? r.target : got % r.target;
  const m = METRICS.find((x) => x.id === r.metric)!;
  return (
    <li className={`py-2 ${ruled}`}>
      <div className="flex items-center gap-2">
        <button type="button" onClick={onOpen} className="flex min-h-[56px] min-w-0 flex-1 items-center gap-2 text-left">
          <span className="min-w-0 flex-1 break-words">{r.name}<span className="sr-only">, edit.</span>
            <span className={`block ${small} ${muted}`}>{ready ? `Earned${ready > 1 ? ` ${ready} times` : ""}. Enjoy it.` : `${days} of ${plural(r.target, m.unit)} ${m.does}`}</span>
          </span>
          <Icon name="next" className={muted} />
        </button>
        {ready > 0 && <Button compact kind="reward" onClick={onUse}>Use it</Button>}
      </div>
      <Bar value={days / r.target} tone="bg-[#ffca16]" className="mt-1.5" />
    </li>
  );
}

function RewardForm({ editing, onSave, onRemove }: { editing?: Reward; onSave: (r: Pick<Reward, "name" | "metric" | "target">) => void; onRemove: (r: Reward) => void }) {
  const [name, setName] = useState(editing?.name ?? "");
  const [metric, setMetric] = useState<Metric>(editing?.metric ?? "calories");
  const [target, setTarget] = useState(String(editing?.target ?? 5));
  const [errors, setErrors] = useState<{ name?: string; target?: string }>({});
  const chosen = METRICS.find((m) => m.id === metric)!;
  function submit(e: FormEvent) {
    e.preventDefault();
    const n = Number(target);
    const found = { ...(name.trim() ? {} : { name: "Say what you’ll earn" }), ...(Number.isInteger(n) && n >= 1 && n <= 100 ? {} : { target: "Enter a whole number from 1 to 100" }) };
    setErrors(found);
    if (!Object.keys(found).length) onSave({ name: name.trim(), metric, target: n });
  }
  return (
    <form onSubmit={submit} noValidate className="hbd-deeper space-y-5">
      <Field label="What you earn" autoFocus={!editing} maxLength={60} placeholder="A takeout meal" value={name} error={errors.name} onChange={(e) => setName(e.target.value)} />
      <fieldset>
        <legend className="mb-1.5 font-medium">What counts</legend>
        <div className="grid grid-cols-2 gap-2">
          {METRICS.map((m) => <button key={m.id} type="button" aria-pressed={metric === m.id} onClick={() => setMetric(m.id)} className={`min-h-[48px] !rounded-[12px] border-[1.5px] ${metric === m.id ? "border-[#70b8ff] bg-[#0d2847] font-bold text-[#c2e6ff]" : `border-[#696e77] ${muted}`}`}>{m.label}</button>)}
        </div>
        <p className={`mt-2 ${small} ${muted}`}>{chosen.rule}</p>
      </fieldset>
      <Field label={`How many ${chosen.unit}s`} inputMode="numeric" value={target} error={errors.target} onChange={(e) => setTarget(e.target.value)} />
      <div className="flex gap-2">
        <Button type="submit">{editing ? "Save" : "Add reward"}</Button>
        {editing && <Button compact kind="danger" onClick={() => onRemove(editing)}>Remove</Button>}
      </div>
    </form>
  );
}

/** Folds a row away before it leaves the list. */
export async function tuck(el: HTMLElement | null | undefined) {
  if (!el?.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const end: CSSProperties = { height: 0, minHeight: 0, opacity: 0, overflow: "hidden" };
  await el.animate([{ height: `${el.offsetHeight}px`, opacity: 1, overflow: "hidden" }, end as Keyframe], { duration: 240, easing: "cubic-bezier(.2, 0, 0, 1)" }).finished.catch(() => {});
}

/** Moves to a control outside the phone, scrolling only as far as it takes to show it and the app that opened. */
export function goTo(el: HTMLElement | null | undefined) {
  el?.focus({ preventScroll: true });
  el?.closest("section")?.querySelector(".hbd-opening")?.scrollIntoView({ block: "nearest" });
  el?.scrollIntoView({ block: "nearest" });
}
