"use client";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

// Shared look for the Brobot demos: the app's own colors, shapes and robot (brobot: src/index.css,
// tailwind.config.js, src/components/Robot.tsx). Everything in these demos is scripted. Nothing calls an AI.

export const C = {
  ink: "#100F16",
  bar: "#16151D",
  line: "#25232F",
  bubble: "#25232F",
  chip: "#1B1A23",
  field: "#2E2C3A",
  soft: "#A19DB0",
  text: "#F2F4F5",
  accent: "#BAA7FF",
  accentTint: "#1B1525",
  accentBorder: "#3C2E69",
  mine: "#33255B",
  onMine: "#E2DDFE",
  onAccent: "#10120E",
  flame: "#FFB020",
  flameText: "#FFCB66",
  flameBg: "#2A2110",
  flameBorder: "#5A4214",
  steel: "#D9DEE4",
};

export const heavy = { fontWeight: 800, letterSpacing: "-0.02em" } as const;

export type Pose = "idle" | "think" | "cheer" | "lift" | "sleepy";

const ARMS: Record<Pose, string> = {
  idle: "M14 45 L7 50 L7.5 56 M34 45 L41 50 L40.5 56",
  think: "M14 45 L5 50 L13 54 M34 45 L44 51 L34 42",
  cheer: "M14 45 L2 34 L-5 12 M34 45 L46 34 L54 11",
  lift: "M14 45 L4 50 L12 54 M34 45 L43 53 L52 43",
  sleepy: "M14 45 L9 51 L17 48 M34 45 L39 51 L31 48",
};
const HANDS: Record<Pose, [number, number][]> = {
  idle: [[7.5, 56], [40.5, 56]],
  think: [[13, 54], [34, 42]],
  cheer: [[-5, 12], [54, 11]],
  lift: [[12, 54], [52, 43]],
  sleepy: [[17, 48], [31, 48]],
};

export function Robot({ pose = "idle", size = 56 }: { pose?: Pose; size?: number }) {
  const arc = { stroke: C.accent, strokeWidth: 2, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg width={size} height={size * 0.92} viewBox="-14 -8 76 70" aria-hidden="true" style={{ flexShrink: 0, overflow: "visible" }}>
      <rect x="18" y="55" width="5" height="7" rx="2.5" fill="#8E95A1" />
      <rect x="25" y="55" width="5" height="7" rx="2.5" fill="#8E95A1" />
      <rect x="14" y="39" width="20" height="18" rx="6" fill="#B9C0C9" />
      <path d={ARMS[pose]} fill="none" stroke={C.steel} strokeWidth="4.7" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="24" y1="4" x2="24" y2="10" stroke="#A19DB0" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="4" r="3" fill="#E2DDFE" />
      <path d="M40 17 L46 13 L45 20 Z M40 19 L47 22 L42 24 Z" fill={C.accent} />
      <rect x="8" y="10" width="32" height="30" rx="10" fill={C.steel} />
      <rect x="7" y="15" width="34" height="7" rx="3" fill={C.accent} />
      <rect x="11" y="24" width="26" height="13" rx="6" fill={C.chip} />
      {pose === "cheer" ? (
        <path d="M15.5 30 Q18 27 20.5 30M27.5 30 Q30 27 32.5 30" {...arc} />
      ) : pose === "sleepy" ? (
        <path d="M15.3 29 Q18 32 20.7 29M27.3 29 Q30 32 32.7 29" {...arc} />
      ) : pose === "lift" ? (
        <path d="M15.8 27.3 L20.2 29.5 L15.8 31.7M32.2 27.3 L27.8 29.5 L32.2 31.7" {...arc} />
      ) : (
        <>
          <circle cx={pose === "think" ? 19.6 : 18} cy={pose === "think" ? 27.8 : 29.5} r="2.6" fill={C.accent} />
          <circle cx={pose === "think" ? 31.6 : 30} cy={pose === "think" ? 27.8 : 29.5} r="2.6" fill={C.accent} />
        </>
      )}
      <path d={pose === "cheer" ? "M19 33 Q24 38.5 29 33 Z" : pose === "think" ? "M21.5 34.7 h4" : "M19 34 Q24 37 29 34"} {...arc} strokeWidth="1.8" fill={pose === "cheer" ? C.accent : "none"} />
      {HANDS[pose].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4.5" fill={C.accent} />
      ))}
    </svg>
  );
}

function Flame() {
  return (
    <svg width="15" height="18" viewBox="0 0 24 28" aria-hidden="true">
      <path d="M12 1 C13 8 21 11 21 18.5 A9 9 0 0 1 3 18.5 C3 13 7 11.5 7.5 7 C10 8.5 11 5 12 1Z" fill={C.flame} />
      <path d="M12 14 C13 17 16 18 16 21 A4 4 0 0 1 8 21 C8 18.5 11 17.5 12 14Z" fill="#FFE08A" />
    </svg>
  );
}

/** The phone frame: fixed height like the other case study demos, scrolling inside. */
export function Phone({ label, children, footer, header }: { label: string; children: ReactNode; footer?: ReactNode; header?: ReactNode }) {
  return (
    <section
      aria-label={label}
      style={{ height: 720, display: "flex", flexDirection: "column", background: C.ink, borderRadius: 12, overflow: "hidden", border: `1px solid ${C.line}`, color: C.text }}
    >
      <style>{`
        @keyframes bbd-in { from { transform: translateY(12px) scale(.95); opacity: 0 } }
        @keyframes bbd-dot { 0%, 60%, 100% { transform: none; opacity: .4 } 30% { transform: translateY(-3px); opacity: 1 } }
        @keyframes bbd-flip { 0% { transform: perspective(900px) rotateY(88deg); opacity: .2 } 60% { transform: perspective(900px) rotateY(-7deg) scale(1.02); opacity: 1 } }
        .bbd-in { animation: bbd-in .32s cubic-bezier(.2, .9, .3, 1.2) }
        .bbd-dot { animation: bbd-dot 1.2s infinite ease-in-out }
        .bbd-flip { animation: bbd-flip .62s cubic-bezier(.2, 0, 0, 1) }
        .bbd-btn:focus-visible { outline: 3px solid ${C.accent}; outline-offset: 2px }
        @media (prefers-reduced-motion: reduce) { .bbd-in, .bbd-dot, .bbd-flip { animation: none } }
      `}</style>
      {header}
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>{children}</div>
      {footer && <div style={{ flexShrink: 0, background: C.bar, borderTop: `1px solid ${C.line}`, padding: "12px 14px 14px" }}>{footer}</div>}
    </section>
  );
}

export function BrobotHeader({ streak, status }: { streak: number; status: string }) {
  return (
    <div style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 11, padding: "12px 16px", background: C.bar, borderBottom: `1px solid ${C.line}` }}>
      <span style={{ width: 46, height: 46, borderRadius: 15, border: `2px solid ${C.accent}`, background: C.chip, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="32" height="32" viewBox="4 0 42 42" aria-hidden="true">
          <line x1="24" y1="4" x2="24" y2="10" stroke="#A19DB0" strokeWidth="2.5" />
          <circle cx="24" cy="4" r="3" fill="#E2DDFE" />
          <path d="M40 17 L46 13 L45 20 Z" fill={C.accent} />
          <rect x="8" y="10" width="32" height="30" rx="10" fill={C.steel} />
          <rect x="7" y="15" width="34" height="7" rx="3" fill={C.accent} />
          <rect x="11" y="24" width="26" height="13" rx="6" fill={C.chip} />
          <circle cx="18" cy="29.5" r="2.6" fill={C.accent} />
          <circle cx="30" cy="29.5" r="2.6" fill={C.accent} />
          <path d="M19 34 Q24 37 29 34" stroke={C.accent} strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      </span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: "block", fontSize: 20, lineHeight: 1.15, ...heavy }}>Brobot</span>
        <span style={{ display: "block", fontSize: 13, color: C.soft }}>{status}</span>
      </span>
      <span
        role="img"
        aria-label={`${streak} workout streak`}
        style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 99, background: C.flameBg, border: `1px solid ${C.flameBorder}`, color: C.flameText, fontSize: 16, ...heavy }}
      >
        <Flame /> {streak}
      </span>
    </div>
  );
}

/** One phrase in **asterisks** pops, the way the app does it. */
export function Say({ children }: { children: string }) {
  return (
    <div className="bbd-in" style={{ maxWidth: "84%", alignSelf: "flex-start", background: C.bubble, borderRadius: "20px 20px 20px 6px", padding: "10px 14px", fontSize: 15, lineHeight: 1.42 }}>
      {children.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? <strong key={i} style={{ color: C.accent, fontSize: 16, fontWeight: 800 }}>{part}</strong> : part,
      )}
    </div>
  );
}

export function Mine({ children }: { children: string }) {
  return (
    <div className="bbd-in" style={{ maxWidth: "80%", alignSelf: "flex-end", background: C.mine, color: C.onMine, borderRadius: "20px 20px 6px 20px", padding: "10px 14px", fontSize: 15, fontWeight: 500, lineHeight: 1.42 }}>
      {children}
    </div>
  );
}

export function Typing() {
  return (
    <div style={{ alignSelf: "flex-start", display: "flex", alignItems: "flex-end", gap: 6 }}>
      <Robot pose="think" size={44} />
      <div style={{ display: "flex", gap: 4, background: C.bubble, borderRadius: "20px 20px 20px 6px", padding: "13px 15px" }}>
        {[0, 1, 2].map((i) => (
          <span key={i} className="bbd-dot" style={{ width: 6, height: 6, borderRadius: 99, background: C.text, animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  );
}

/** The scrolling message list. Follows the newest message without moving the page around it. */
export function Feed({ children, count }: { children: ReactNode; count: number }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (box.current) box.current.scrollTop = count > 1 ? box.current.scrollHeight : 0;
  }, [count]);
  return (
    <div ref={box} role="log" aria-label="Messages" tabIndex={0} style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10, padding: 14 }}>
      {children}
    </div>
  );
}

export function Big({ children, onClick, quiet, disabled }: { children: ReactNode; onClick: () => void; quiet?: boolean; disabled?: boolean }) {
  return (
    <button
      type="button"
      className="bbd-btn"
      onClick={onClick}
      disabled={disabled}
      style={{
        width: "100%",
        minHeight: 48,
        borderRadius: 16,
        padding: "8px 14px",
        border: quiet ? `1.5px solid ${C.accentBorder}` : "none",
        background: quiet ? C.bar : C.accent,
        color: quiet ? C.accent : C.onAccent,
        fontSize: quiet ? 15 : 18,
        fontWeight: quiet ? 700 : 800,
        cursor: disabled ? "default" : "pointer",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      {children}
    </button>
  );
}

/** A quick reply. */
export function Reply({ children, onClick, disabled }: { children: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      className="bbd-btn"
      onClick={onClick}
      disabled={disabled}
      style={{ minHeight: 44, borderRadius: 15, border: `1.5px solid ${C.accentBorder}`, background: C.ink, color: C.accent, fontSize: 14, fontWeight: 700, padding: "6px 13px", cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.5 : 1 }}
    >
      {children}
    </button>
  );
}

export function Pill({ children, hot }: { children: ReactNode; hot?: boolean }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", borderRadius: 99, padding: "5px 10px", fontSize: 11, fontWeight: 800, letterSpacing: ".06em", background: hot ? C.flame : C.bubble, color: hot ? C.onAccent : "#CFCBDA" }}>
      {children}
    </span>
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
