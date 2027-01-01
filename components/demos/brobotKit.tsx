"use client";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Flame, Robot, RobotArt, RobotFace, type Pose } from "./brobotRobot";

// The Brobot app's screens, for its demos: the same layout, sizes, fonts and words as the app (brobot:
// src/components). When the app changes, change these to match. Everything is scripted. Nothing calls an AI.

const inter = Inter({ subsets: ["latin"], variable: "--font-bro", preload: false });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bro-display", preload: false });

export const display = "font-bro-display font-extrabold";
const VARS = { "--accent": "#BAA7FF", "--accent-container": "#33255B", "--tertiary": "#E2DDFE", "--flame": "#FFB020", "--flame-core": "#FFE08A" } as CSSProperties;

/** A 390 by 844 phone with the app in it. Anything the app doesn't have goes outside, in `before` and `after`. */
export function Phone({ label, children, before, after }: { label: string; children: ReactNode; before?: ReactNode; after?: ReactNode }) {
  return (
    <section aria-label={label} className="mx-auto w-full max-w-[390px]">
      {before && <div className="mb-4">{before}</div>}
      <div style={VARS} className={`${inter.variable} ${bricolage.variable} relative flex aspect-[390/844] w-full flex-col overflow-hidden rounded-[32px] bg-bro-ink font-bro tracking-normal text-bro-text antialiased ring-1 ring-black/10 dark:ring-white/15`}>
        <style>{`
          @keyframes bbd-in { from { transform: translateY(14px) scale(.92); opacity: 0 } }
          @keyframes bbd-dot { 0%, 60%, 100% { transform: none; opacity: .4 } 30% { transform: translateY(-3px); opacity: 1 } }
          @keyframes bbd-flip { 0% { transform: perspective(900px) rotateY(88deg) scale(.94); opacity: .2 } 60% { transform: perspective(900px) rotateY(-7deg) scale(1.02); opacity: 1 } }
          @keyframes bbd-slap { 0% { transform: scale(1.5) rotate(9deg); opacity: 0 } 45% { transform: scale(.93) rotate(-5deg); opacity: 1 } 70% { transform: scale(1.03) rotate(-2deg) } }
          @keyframes bbd-fall { 0% { transform: translateY(-40px); opacity: 0 } 10% { opacity: 1 } 100% { transform: translateY(520px) rotate(540deg); opacity: 0 } }
          .bbd-in { animation: bbd-in .32s cubic-bezier(.2, .9, .3, 1.2) }
          .bbd-dot { animation: bbd-dot 1.2s infinite ease-in-out }
          .bbd-flip { animation: bbd-flip .62s cubic-bezier(.2, 0, 0, 1) }
          .bbd-slap { animation: bbd-slap .42s ease-out }
          .bbd-fall { animation: bbd-fall 3.2s cubic-bezier(.3, .6, .5, 1) both }
          .bbd-feed::-webkit-scrollbar { display: none }
          .bbd-feed { scrollbar-width: none }
          .bbd-feed :focus-visible, .bbd-feed:focus-visible, .bbd-bar :focus-visible { outline: 3px solid #BAA7FF; outline-offset: 2px }
          .bbd-sticker > svg { filter: drop-shadow(1px 0 0 #1b1a23) drop-shadow(-1px 0 0 #1b1a23) drop-shadow(0 1px 0 #1b1a23) drop-shadow(0 -1px 0 #1b1a23) drop-shadow(2px 0 0 #f2f4f5) drop-shadow(-2px 0 0 #f2f4f5) drop-shadow(0 2px 0 #f2f4f5) drop-shadow(0 -2px 0 #f2f4f5) }
          @media (prefers-reduced-motion: reduce) { .bbd-in, .bbd-dot, .bbd-flip, .bbd-slap { animation: none } .bbd-fall { display: none } }
        `}</style>
        {children}
      </div>
      {after && <div className="mt-4">{after}</div>}
    </section>
  );
}

/** A control for the demo itself, so it looks like the page and not like the app. */
export function Outside({ children, onClick, pressed }: { children: ReactNode; onClick: () => void; pressed?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className={`min-h-11 flex-1 rounded-lg border px-3 text-sm font-semibold transition-colors ${pressed ? "border-site-accent bg-site-tint text-site-ink" : "border-site-strong text-site-ink hover:bg-site-raised"}`}
    >
      {children}
    </button>
  );
}

const ICON = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
export const Check = ({ size = 20, width = 2.8 }: { size?: number; width?: number }) => <svg {...ICON} width={size} height={size} strokeWidth={width}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
export const Plus = ({ size = 18 }: { size?: number }) => <svg {...ICON} width={size} height={size} strokeWidth="3"><path d="M12 5v14M5 12h14" /></svg>;
export const Minus = ({ size = 16 }: { size?: number }) => <svg {...ICON} width={size} height={size} strokeWidth="3"><path d="M5 12h14" /></svg>;
export const PlaceIcon = ({ place, size = 22 }: { place: Place; size?: number }) => (
  <svg {...ICON} width={size} height={size} strokeWidth="2.2"><path d={place === "home" ? "M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6" : "M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"} /></svg>
);

/* ── The chat ── */

const CONFETTI = Array.from({ length: 22 }, (_, i) => ({ left: `${(((i * 37 + 11) % 380) / 390) * 100}%`, width: i % 3 ? 6 : 8, height: i % 3 ? 14 : 8, borderRadius: i % 4 ? 2 : "50%", animationDelay: `${((i * 0.27) % 3).toFixed(2)}s`, background: ["#E2DDFE", "#BAA7FF", "#F2F4F5", "#B5B2BC"][i % 4] }));

export function ChatHeader({ streak, typing, celebrating }: { streak: number; typing?: boolean; celebrating?: boolean }) {
  return (
    <>
      {celebrating && <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">{CONFETTI.map((c, i) => <span key={i} className="bbd-fall absolute top-0" style={c} />)}</div>}
      <header className="flex shrink-0 items-center gap-3 border-b border-bro-line bg-bro-bar px-[18px] py-3.5">
        <span aria-hidden="true" className="-ml-2.5 flex h-11 w-11 shrink-0 items-center justify-center text-bro-soft">
          <svg {...ICON} width="22" height="22" strokeWidth="2.4"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
        </span>
        <div className="relative h-[52px] w-[52px] shrink-0">
          <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[18px] border-2 border-bro-accent bg-[#201F29]">
            <RobotFace pose={celebrating ? "cheer" : "idle"} />
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-[3px] border-bro-bar bg-bro-secondary" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h4 className={`text-2xl leading-[1.05] tracking-[-0.5px] ${display}`}>Brobot</h4>
          <p className={`flex items-center gap-1.5 truncate text-[13px] leading-[19.5px] ${celebrating ? "font-semibold text-bro-accent" : "text-bro-soft"}`}>
            {!celebrating && <span className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-bro-secondary" />}
            {typing ? "typing" : celebrating ? "Absolutely losing it rn" : "Ready to get after it"}
          </p>
        </div>
        <span role="img" aria-label={`${streak} day streak`} className={`flex items-center gap-1 rounded-full py-[7px] pl-2 pr-[11px] ${celebrating ? "bg-bro-flame shadow-[0_0_0_4px_#2A2110,0_0_22px_#FFB020]" : "border border-bro-flame-border bg-bro-flame-bg"}`}>
          <Flame body={celebrating ? "#FFF3E6" : "var(--flame)"} />
          <span className={`text-[17px] leading-none ${display} ${celebrating ? "text-[#1A0E05]" : "text-bro-flame-text"}`}>{streak}</span>
        </span>
      </header>
    </>
  );
}

/** The message bar. Without `onSend` it's only there for the layout. */
export function Composer({ onSend, busy }: { onSend?: (text: string) => void; busy?: boolean }) {
  const [text, setText] = useState("");
  const id = useId();
  const ready = !!onSend && !busy && !!text.trim();
  return (
    <form
      className="bbd-bar flex shrink-0 items-center gap-2.5 border-t border-bro-line bg-bro-bar px-3 pb-3.5 pt-2"
      onSubmit={(e) => {
        e.preventDefault();
        if (!ready) return;
        onSend!(text.trim());
        setText("");
      }}
    >
      <label htmlFor={id} className="sr-only">Message Brobot</label>
      <input
        id={id}
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={!onSend}
        maxLength={120}
        autoComplete="off"
        enterKeyHint="send"
        placeholder="Talk to Brobot..."
        className="h-[46px] min-w-0 flex-1 rounded-full border-[1.5px] border-bro-field bg-bro-ink px-[18px] text-base text-bro-text outline-none placeholder:text-bro-muted focus:border-bro-accent"
      />
      <button type="submit" disabled={!ready} aria-label="Send" className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-bro-accent text-bro-on-accent transition-opacity disabled:opacity-40">
        <svg {...ICON} width="20" height="20" strokeWidth="2.6"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </form>
  );
}

export type Line =
  | { from: "him"; text: string; at: number }
  | { from: "me"; text: string }
  | { from: "sticker"; pose: Pose; words: string }
  | { from: "streak"; count: number }
  /** A card the demo draws itself. */
  | { from: "card"; id: string };

/** Minutes past midnight, as the app writes it. */
export const clock = (m: number) => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, "0")} ${m < 720 ? "AM" : "PM"}`;

/** The message list. It rests on the newest message, or on `show` when there's a card to look at. */
export function Feed({ start, lines, typing, card, children, show }: { start: number; lines: Line[]; typing?: boolean; card?: (id: string, i: number) => ReactNode; children?: ReactNode; show?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const settled = useRef(false);
  const last = JSON.stringify(lines[lines.length - 1]);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const target = show && el.querySelector(`[data-card="${show}"]`);
    const top = target ? el.scrollTop + target.getBoundingClientRect().top - el.getBoundingClientRect().top - 12 : el.scrollHeight;
    el.scrollTo({ top, behavior: settled.current && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" });
    settled.current = true;
  }, [lines.length, last, typing, show]);
  return (
    <div ref={box} role="log" aria-label="Messages" tabIndex={0} className="bbd-feed min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 pb-2 pt-[18px]">
      <div className="flex min-h-full flex-col justify-end gap-2.5">
        <p className="mb-1.5 mt-2 self-center text-xs font-semibold tracking-[.4px] text-bro-muted">TODAY {clock(start)}</p>
        {lines.map((l, i) =>
          l.from === "him" ? (
            <Him key={i} at={l.at} last={lines[i + 1]?.from !== "him"}>{l.text}</Him>
          ) : l.from === "me" ? (
            <div key={i} className="bbd-in max-w-[78%] self-end whitespace-pre-wrap break-words rounded-[20px_20px_6px_20px] bg-bro-accent-container px-[15px] py-[11px] text-base font-medium leading-[1.4] text-bro-on-accent-container">{l.text}</div>
          ) : l.from === "sticker" ? (
            <Sticker key={i} pose={l.pose} words={l.words} />
          ) : l.from === "streak" ? (
            <Celebration key={i} count={l.count} />
          ) : (
            <div key={i} data-card={l.id} className="shrink-0">{card?.(l.id, i)}</div>
          ),
        )}
        {typing ? (
          <div className="bbd-in flex items-end gap-1.5 self-start">
            <Robot pose="think" size={56} />
            <div className="mb-1 flex gap-1 rounded-[20px_20px_20px_6px] bg-bro-bubble px-4 py-[15px]">
              {[0, 1, 2].map((i) => <span key={i} className="bbd-dot h-1.5 w-1.5 rounded-full bg-bro-text" style={{ animationDelay: `${i * 0.15}s` }} />)}
            </div>
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}

/** One phrase in **asterisks** pops, the way the app does it. */
function Him({ children, at, last }: { children: string; at: number; last: boolean }) {
  return (
    <>
      <div className="bbd-in max-w-[82%] self-start whitespace-pre-wrap break-words rounded-[20px_20px_20px_6px] bg-bro-bubble px-[15px] py-[11px] text-base leading-[1.4]">
        {children.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i} className={`text-lg tracking-[.3px] text-bro-accent ${display}`}>{part}</strong> : part))}
      </div>
      {last && <span className="-mt-1.5 pl-1.5 text-[11px] leading-[16.5px] text-bro-muted">Brobot · {clock(at)}</span>}
    </>
  );
}

/** Ways to answer. The app offers these under his hello; the demos offer them each time, so nobody has to type. */
export const Starters = ({ children }: { children: ReactNode }) => <div role="group" aria-label="Your reply" className="mt-1 flex flex-wrap gap-2">{children}</div>;
export const Starter = ({ onClick, children }: { onClick: () => void; children: ReactNode }) => (
  <button type="button" onClick={onClick} className="min-h-12 rounded-2xl border-[1.5px] border-bro-accent-border bg-bro-bar px-4 text-[15px] font-bold text-bro-accent">{children}</button>
);

function Sticker({ pose, words }: { pose: Pose; words: string }) {
  return (
    <div role="img" aria-label={`Brobot sticker: ${words}`} className="bbd-sticker bbd-slap -my-1 ml-1 self-start">
      <svg className="block" width="164" height="160" viewBox="-33 -12 114 111" overflow="visible" aria-hidden="true">
        <RobotArt pose={pose} />
        <text x="24" y="92" textAnchor="middle" transform="rotate(-3 24 92)" className="font-bro-display" fontSize={words.length > 11 ? 15.5 : 18} fontWeight="800" fill="var(--accent)" stroke="#1B1A23" strokeWidth="4.5" strokeLinejoin="round" paintOrder="stroke">{words}</text>
      </svg>
    </div>
  );
}

const RAYS = "M150 150 L140 0 L160 0 Z M150 150 L140 300 L160 300 Z M150 150 L0 140 L0 160 Z M150 150 L300 140 L300 160 Z M150 150 L37 30 L52 18 Z M150 150 L263 270 L248 282 Z M150 150 L270 37 L282 52 Z M150 150 L30 263 L18 248 Z";

function Celebration({ count }: { count: number }) {
  const bars = Math.min(count, 7);
  return (
    <div role="group" aria-label="Streak celebration" className="bbd-in relative mt-1.5 flex shrink-0 flex-col items-center gap-1 overflow-hidden rounded-[28px] border-[1.5px] border-bro-tertiary-border bg-bro-tertiary-tint px-[18px] pb-5 pt-[22px]">
      <svg width="300" height="300" viewBox="0 0 300 300" aria-hidden="true" className="absolute -top-[78px] left-1/2 -ml-[150px] max-w-none opacity-[.16]"><path d={RAYS} fill="var(--tertiary)" /></svg>
      <p className="relative mt-1.5 flex items-baseline gap-2">
        <span className={`text-[64px] leading-[.9] text-bro-tertiary ${display}`}>{count}</span>
        <span className={`text-[22px] leading-none text-bro-text ${display}`}>DAY STREAK</span>
      </p>
      <div aria-hidden="true" className="relative mt-2.5 flex gap-1.5">
        {Array.from({ length: bars }, (_, i) => <span key={i} className={`h-2 w-[30px] rounded ${i === bars - 1 ? "bg-bro-tertiary" : "bg-bro-flame"}`} />)}
      </div>
      <p className="relative mt-2 text-[13px] text-[#BAB6C7]">{count <= 1 ? "Day one of the streak. Here we go." : "Another one in the books."}</p>
    </div>
  );
}

/* ── Workouts ── */

export type Place = "home" | "gym";
export type Load = "light" | "medium" | "heavy" | null;
export type Move = { name: string; sets: number; amount: number; unit: "reps" | "secs" | "mins"; load: Load; was?: number };
export type Routine = { id: string; name: string; home: Move[]; gym: Move[]; backup?: boolean; addOn?: boolean };

const m = (name: string, sets: number, amount: number, load: Load = null, unit: Move["unit"] = "reps"): Move => ({ name, sets, amount, unit, load });
/** The app's own starter workouts, plus a cardio day. */
export const ROUTINES: Routine[] = [
  {
    id: "push", name: "Push day",
    home: [m("DB bench press", 4, 10, "heavy"), m("Incline DB press", 3, 10, "medium"), m("Seated DB shoulder press", 3, 10, "medium"), m("Tower dips", 3, 12), m("DB lateral raises", 3, 15, "light")],
    gym: [m("Barbell bench press", 4, 8, "heavy"), m("Incline DB press", 3, 10, "medium"), m("Overhead press", 3, 8, "medium"), m("Cable lateral raises", 3, 15, "light"), m("Rope pushdowns", 3, 12, "medium")],
  },
  {
    id: "pull", name: "Pull day",
    home: [m("Pull-ups", 4, 8), m("One-arm DB row", 3, 10, "heavy"), m("KB swings", 3, 15, "heavy"), m("DB reverse fly", 3, 12, "light"), m("DB hammer curls", 3, 12, "medium")],
    gym: [m("Lat pulldown", 4, 10, "heavy"), m("Seated cable row", 3, 10, "medium"), m("Face pulls", 3, 15, "light"), m("Back extensions", 3, 12), m("Barbell curls", 3, 10, "medium")],
  },
  {
    id: "legs", name: "Leg day",
    home: [m("KB goblet squats", 4, 12, "heavy"), m("DB Romanian deadlifts", 3, 10, "heavy"), m("Bulgarian split squats", 3, 10, "medium"), m("KB swings", 3, 15, "heavy"), m("DB calf raises", 3, 20, "heavy")],
    gym: [m("Back squats", 4, 8, "heavy"), m("Romanian deadlifts", 3, 10, "heavy"), m("Leg press", 3, 12, "heavy"), m("Leg curls", 3, 12, "medium"), m("Standing calf raises", 3, 15, "heavy")],
  },
  { id: "cardio", name: "Cardio", home: [m("Jump rope", 1, 15, null, "mins")], gym: [m("Treadmill run", 1, 15, null, "mins")] },
];
/** What "Add routine" adds in the demo: the app's fourth starter workout. */
export const CORE: Routine = {
  id: "core", name: "Core day",
  home: [m("Hanging knee raises", 4, 12), m("KB Russian twists", 3, 20, "medium"), m("DB renegade rows", 3, 10, "light"), m("Plank", 3, 60, null, "secs")],
  gym: [m("Cable crunches", 4, 15, "medium"), m("Hanging leg raises", 3, 12), m("Pallof press", 3, 12, "medium"), m("Plank", 3, 60, null, "secs")],
};

const PER_SET = 1.9;
export const minutesOf = (moves: Move[]) => Math.max(5, Math.round(moves.reduce((sum, e) => sum + e.sets * (e.unit === "mins" ? Math.max(PER_SET, e.amount) : PER_SET), 0) / 5) * 5);
export const amountOf = (e: Move, sets = e.sets) => (e.unit === "mins" && sets === 1 ? `${e.amount} min` : `${sets}×${e.amount}${e.unit === "secs" ? "s" : e.unit === "mins" ? " min" : ""}`);
export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
export const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** The app's cut: keep the order, drop a set from each, stop when the time's used up. Under ten minutes, skip what needs a warm-up. */
export function trim(moves: Move[], minutes: number): Move[] {
  if (minutes >= minutesOf(moves)) return moves;
  const tiny = minutes < 10;
  let left = Math.max(1, Math.round(minutes / PER_SET));
  const kept: Move[] = [];
  for (const e of moves.slice(tiny ? Math.max(0, moves.findIndex((x) => x.load !== "heavy")) : 0)) {
    if (left <= 0) break;
    const sets = Math.min(tiny ? e.sets : Math.max(1, e.sets - 1), left);
    if (sets === 1 && e.sets >= 3 && kept.length) break;
    kept.push(sets < e.sets ? { ...e, sets, was: e.sets } : e);
    left -= sets;
  }
  return kept;
}

/** Shrinks a heading until its longest word fits beside the big number. */
function Fitted({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el?.parentElement) return;
    const fit = () => {
      let size = 38;
      el.style.fontSize = `${size}px`;
      while (size > 26 && el.scrollWidth > el.clientWidth) el.style.fontSize = `${(size -= 2)}px`;
    };
    fit();
    // Only a new width matters. Fitting nudges the height, so reacting to that would never settle.
    let width = el.parentElement.clientWidth;
    const watch = new ResizeObserver(([entry]) => {
      const now = (entry.target as HTMLElement).clientWidth;
      if (now === width) return;
      width = now;
      fit();
    });
    watch.observe(el.parentElement);
    return () => watch.disconnect();
  }, [children]);
  return <h4 ref={ref} className={`min-w-0 text-[38px] leading-[.95] tracking-[-1px] ${display}`}>{children}</h4>;
}

const pill = "inline-flex items-center gap-[5px] rounded-full px-2.5 py-[5px] text-[11px] font-extrabold leading-[16.5px] tracking-[.8px]";

/** The ticket both workouts and reminders come on: badge, name, big number, tear line. */
function Ticket({ label, badge, pose, title, big, unit, scale, children }: { label: string; badge: ReactNode; pose: Pose; title: string; big: string; unit: string; scale?: ReactNode; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className="bbd-in relative overflow-hidden rounded-[28px] border-[1.5px] border-bro-field bg-bro-chip">
      <svg width="260" height="260" viewBox="0 0 300 300" aria-hidden="true" className="pointer-events-none absolute -right-[90px] -top-[120px] max-w-none opacity-[.14]"><path d={RAYS} fill="var(--accent)" /></svg>
      <div className="relative flex flex-col gap-1.5 px-[18px] pb-2.5 pt-4">
        <div className="flex items-center justify-between gap-2">
          {badge}
          <Robot pose={pose} size={56} />
        </div>
        <div className="-mt-1 flex items-end justify-between gap-3">
          <Fitted>{title}</Fitted>
          <p className="flex shrink-0 items-baseline gap-1 text-bro-accent">
            <span className={`text-[40px] leading-[.9] ${display}`}>{big}</span>
            <span className="text-xs font-bold tracking-[.6px]">{unit}</span>
          </p>
        </div>
        {scale}
      </div>
      <div aria-hidden="true" className="relative flex h-5 items-center">
        <span className="absolute -left-[11px] h-5 w-5 rounded-full border-[1.5px] border-bro-field bg-bro-ink" />
        <span className="mx-[18px] flex-1 border-t-2 border-dashed border-bro-field" />
        <span className="absolute -right-[11px] h-5 w-5 rounded-full border-[1.5px] border-bro-field bg-bro-ink" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

export type TicketState = "open" | "done" | "closed";

/** Today's routine, whole or cut to the time. */
export function RoutineTicket({ routine, minutes, place = "home", spot, state, onDone, extra }: { routine: Routine; minutes?: number; place?: Place; spot?: string; state: TicketState; onDone: () => void; extra?: ReactNode }) {
  const all = routine.backup && !routine[place].length ? routine.gym : routine[place];
  const full = minutesOf(all);
  const mins = Math.min(minutes ?? full, full);
  const short = mins < full;
  const moves = trim(all, mins);
  const hidden = all.length - moves.length;
  const steps = [...(mins === 5 ? [5] : []), 10, 15, 20].filter((x) => x < full);
  return (
    <Ticket
      label={`Today's routine: ${routine.name}, ${mins} minutes`}
      pose={state === "done" ? "cheer" : state === "open" ? "lift" : "idle"}
      title={routine.name}
      big={String(mins)}
      unit="MIN"
      badge={
        short ? (
          <span className={`${pill} bg-bro-flame text-bro-on-accent`}><Flame size={13} body="#10120E" core="var(--flame)" />{mins} MIN VERSION</span>
        ) : routine.backup ? (
          <span className={`${pill} bg-bro-bubble text-bro-secondary`}>BACKUP WORKOUT</span>
        ) : (
          <span className={`${pill} bg-bro-bubble text-bro-secondary`}><PlaceIcon place={place} size={12} />TODAY&apos;S ROUTINE · {place.toUpperCase()}</span>
        )
      }
      scale={
        short && (
          <div className="mt-2 flex flex-col gap-1.5">
            <div role="img" aria-label={`${mins} of ${full} minutes`} className="relative h-2.5 overflow-hidden rounded-full bg-bro-field">
              <span className="absolute inset-y-0 left-0 rounded-full bg-bro-flame" style={{ width: `${(mins / full) * 100}%` }} />
            </div>
            <div aria-hidden="true" className="flex justify-between text-[11px] font-bold text-bro-muted">
              {steps.map((x) => <span key={x} className={x === mins ? "text-bro-flame-text" : undefined}>{x}</span>)}
              <span>{full} full</span>
            </div>
          </div>
        )
      }
    >
      <ol className="list-none px-[18px]">
        {moves.map((e, i) => (
          <li key={e.name} className="flex min-h-11 items-center gap-3 border-b border-bro-field py-1">
            <span aria-hidden="true" className={`flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[9px] bg-bro-bubble text-sm text-bro-secondary ${display}`}>{i + 1}</span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[15px] font-semibold leading-[22.5px]">{e.name}</span>
              {e.load && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold leading-[16.5px] tracking-[.4px] text-bro-soft">
                  <span aria-hidden="true" className="flex items-end gap-[2px]">
                    {[1, 2, 3].map((n) => <span key={n} className={`w-[3px] rounded-sm ${n <= ["light", "medium", "heavy"].indexOf(e.load!) + 1 ? "bg-bro-accent" : "bg-bro-field"}`} style={{ height: 4 + n * 2 }} />)}
                  </span>
                  {e.load.toUpperCase()}
                </span>
              )}
            </span>
            <span className="flex flex-col items-end gap-px">
              <span className={`whitespace-nowrap text-lg text-bro-text ${display}`}>{amountOf(e)}</span>
              {e.was && <span className="text-[11px] font-semibold text-bro-flame-text">was {amountOf(e, e.was)}</span>}
            </span>
          </li>
        ))}
        {hidden > 0 && (
          <li className="flex min-h-11 items-center gap-3 py-1 text-[13px] font-semibold text-bro-soft">
            <span aria-hidden="true" className="h-[26px] w-[26px] shrink-0 rounded-[9px] border-[1.5px] border-dashed border-[#3E3B4C]" />
            {plural(hidden, "more exercise")} in the full {full} minute {routine.name}
          </li>
        )}
      </ol>
      {extra}
      <div className="flex flex-col gap-2.5 px-[18px] pb-4 pt-3">
        <p className="flex items-center gap-1.5 text-[13px] text-[#BAB6C7]">
          <svg {...ICON} className="shrink-0" width="16" height="16" strokeWidth="2.4"><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2M10 2h4" /></svg>
          {plural(moves.length, "exercise")} · {plural(moves.reduce((n, e) => n + e.sets, 0), "set")} · {short || routine.backup ? "still counts for your streak" : (spot ?? "not in your rotation")}
        </p>
        {state === "done" ? (
          <div className={`flex min-h-[52px] items-center justify-center gap-2 rounded-[18px] border-[1.5px] border-bro-accent-border bg-bro-bar text-lg text-bro-accent ${display}`}><Check />Crushed it</div>
        ) : state === "open" ? (
          <button type="button" onClick={onDone} className={`flex min-h-[52px] items-center justify-center gap-2 rounded-[18px] bg-bro-accent text-[21px] text-bro-on-accent ${display}`}>
            <svg {...ICON} width="20" height="20" strokeWidth="2.2"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" /></svg>
            Done!
          </button>
        ) : null}
      </div>
    </Ticket>
  );
}

const Bell = () => <svg {...ICON} width="12" height="12" strokeWidth="2.6"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>;

export function ReminderTicket({ name, task, at, doneAt, onDone }: { name: string; task: string; at: number; doneAt?: number; onDone: () => void }) {
  const [time, half] = clock(at).split(" ");
  return (
    <Ticket label={`Reminder: ${name} at ${clock(at)}`} badge={<span className={`${pill} bg-bro-bubble text-bro-secondary`}><Bell />REMINDER</span>} pose={doneAt ? "cheer" : "wave"} title={name} big={time} unit={half}>
      <div className="flex min-h-[52px] items-center gap-3 px-[18px] pb-1 pt-1.5">
        <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[9px] bg-bro-bubble text-bro-secondary"><Bell /></span>
        <span className="text-lg font-bold">{task}</span>
      </div>
      <div className="px-[18px] pb-4 pt-2.5">
        {doneAt ? (
          <div role="status" className="flex min-h-14 items-center gap-2.5 rounded-[18px] bg-bro-accent-container pl-4 pr-3 text-bro-on-accent-container">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-bro-accent text-bro-on-accent"><Check /></span>
            <span className={`flex-1 text-lg ${display}`}>Done {clock(doneAt)}</span>
          </div>
        ) : (
          <button type="button" onClick={onDone} className={`flex min-h-14 w-full items-center justify-center gap-2 rounded-[18px] bg-bro-accent text-[21px] text-bro-on-accent ${display}`}><Check />Done</button>
        )}
      </div>
    </Ticket>
  );
}

/** Runs one thing at a time after a beat, and cancels it if the demo goes away. */
export function useLater() {
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (run: () => void, ms = 750) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(run, ms);
  };
}
