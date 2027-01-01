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

export type Pose = "idle" | "think" | "cheer" | "lift";

type Pt = [number, number];
const EDGE = "#5E6675", JOINT = "#474354", JOINT_EDGE = "#24212E", DEEP = "#53487B";
const casing = { fill: C.steel, stroke: EDGE, strokeWidth: 1.3, strokeLinejoin: "round" } as const;
const painted = { fill: C.accent, stroke: DEEP, strokeWidth: 1.3, strokeLinejoin: "round" } as const;
const joint = { fill: JOINT, stroke: JOINT_EDGE, strokeWidth: 1.2, strokeLinejoin: "round" } as const;
const arc = { stroke: C.accent, strokeWidth: 2, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Elbow, then hand. */
const ARMS: Record<Pose, { l: [Pt, Pt]; r: [Pt, Pt] }> = {
  idle: { l: [[-5, 59], [-4, 73]], r: [[53, 59], [52, 73]] },
  think: { l: [[-9, 58], [6, 69]], r: [[53, 61], [33, 43]] },
  cheer: { l: [[-10, 34], [-8, 11]], r: [[58, 34], [56, 11]] },
  lift: { l: [[-9, 33], [-6, 8]], r: [[57, 33], [54, 8]] },
};

/** A casing around a limb, from t0 to t1 of the way along it. */
function shell([ax, ay]: Pt, [bx, by]: Pt, t0: number, t1: number, w0: number, w1: number) {
  const long = Math.hypot(bx - ax, by - ay);
  const ux = (bx - ax) / long, uy = (by - ay) / long;
  const p = (t: number, w: number) => `${(ax + (bx - ax) * t - uy * w).toFixed(2)} ${(ay + (by - ay) * t + ux * w).toFixed(2)}`;
  return `M${p(t0, w0)} L${p(t1, w1)} L${p(t1, -w1)} L${p(t0, -w0)} Z`;
}

function Arm({ s, e, h }: { s: Pt; e: Pt; h: Pt }) {
  return (
    <>
      <path d={`M${s} L${e}`} stroke={JOINT_EDGE} strokeWidth="5.6" />
      <path d={shell(s, e, 0.3, 0.84, 4.6, 4.1)} {...casing} />
      <circle cx={s[0]} cy={s[1]} r="6.2" {...casing} />
      <circle cx={s[0]} cy={s[1]} r="2.5" {...joint} />
      <path d={`M${e} L${h}`} stroke={JOINT_EDGE} strokeWidth="5.6" />
      <path d={shell(e, h, 0.22, 0.72, 3.9, 5.2)} {...casing} />
      <path d={shell(e, h, 0.5, 0.6, 4.1, 4.3)} fill={C.accent} />
      <circle cx={e[0]} cy={e[1]} r="3.5" {...joint} />
      <circle cx={e[0]} cy={e[1]} r="1.2" fill="#AEB6C1" />
      <rect x={h[0] - 5} y={h[1] - 4.8} width="10" height="9.6" rx="3.4" {...painted} />
      <path d={`M${h[0] - 1.7} ${h[1] + 0.6} v3M${h[0] + 1.7} ${h[1] + 0.6} v3`} stroke={DEEP} strokeWidth="1.2" strokeLinecap="round" />
    </>
  );
}

/** His chest screen goes with what he's doing. */
function ChestScreen({ pose }: { pose: Pose }) {
  if (pose === "think") return <>{[17.5, 24, 30.5].map((x) => <circle key={x} cx={x} cy="52" r="1.9" fill={C.accent} />)}</>;
  if (pose === "cheer") return <path d="M24 57.5 C15 51.5 17.5 46 21 46.5 Q23 47 24 49 Q25 47 27 46.5 C30.5 46 33 51.5 24 57.5 Z" fill={C.accent} />;
  if (pose === "lift") return <path d="M13.5 52 L16 47.5 L19 56.5 L22 47.5 L25 56.5 L28 47.5 L31 56.5 L34.5 50" {...arc} />;
  return <path d="M13.5 52.5 H19 L21.5 48 L25 56.5 L27.5 52.5 H34.5" {...arc} strokeWidth="1.9" />;
}

function Head({ pose }: { pose: Pose }) {
  return (
    <g transform={pose === "think" ? "rotate(-5 24 40)" : undefined}>
      <line x1="24" y1="4" x2="24" y2="10" stroke="#A19DB0" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="4" r="3" fill="#E2DDFE" />
      <path d="M40 17 L46 13 L45 20 Z M40 19 L47 22 L42 24 Z" fill={C.accent} />
      <rect x="8" y="10" width="32" height="30" rx="10" fill={C.steel} />
      <rect x="7" y="15" width="34" height="7" rx="3" fill={C.accent} />
      <rect x="11" y="24" width="26" height="13" rx="6" fill={C.chip} />
      {pose === "cheer" ? (
        <path d="M15.5 30 Q18 27 20.5 30M27.5 30 Q30 27 32.5 30" {...arc} />
      ) : pose === "lift" ? (
        <path d="M15.8 27.3 L20.2 29.5 L15.8 31.7M32.2 27.3 L27.8 29.5 L32.2 31.7" {...arc} />
      ) : (
        <>
          <circle cx={pose === "think" ? 19.6 : 18} cy={pose === "think" ? 27.8 : 29.5} r="2.6" fill={C.accent} />
          <circle cx={pose === "think" ? 31.6 : 30} cy={pose === "think" ? 27.8 : 29.5} r="2.6" fill={C.accent} />
        </>
      )}
      <path
        d={pose === "cheer" ? "M19 33 Q24 38.5 29 33 Z" : pose === "think" ? "M21.5 34.7 h4" : pose === "lift" ? "M20.5 34.5 h7" : "M19 34 Q24 37 29 34"}
        {...arc}
        strokeWidth="1.8"
        fill={pose === "cheer" ? C.accent : "none"}
      />
      <circle cx="11" cy="32" r="2" fill="#E2DDFE" opacity=".7" />
      <circle cx="37" cy="32" r="2" fill="#E2DDFE" opacity=".7" />
    </g>
  );
}

/** All of him. `size` is his width. */
export function Robot({ pose = "idle", size = 56 }: { pose?: Pose; size?: number }) {
  const { l, r } = ARMS[pose];
  const left = <Arm s={[4, 47]} e={l[0]} h={l[1]} />;
  const right = <Arm s={[44, 47]} e={r[0]} h={r[1]} />;
  const front = pose === "lift" || pose === "think";
  return (
    <svg width={size} height={size * 1.06} viewBox="-23 -9 94 100" aria-hidden="true" style={{ flexShrink: 0, overflow: "visible" }}>
      {pose === "lift" && (
        <>
          <path d="M-20 7.5 H68" stroke="#9AA1AD" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="-18.5" y="-4" width="5.5" height="23" rx="2.3" {...painted} />
          <rect x="61" y="-4" width="5.5" height="23" rx="2.3" {...painted} />
        </>
      )}
      {[16, 32].map((x) => (
        <g key={x}>
          <path d={`M${x} 73 V86`} stroke={JOINT_EDGE} strokeWidth="6.5" />
          <rect x={x - 4.8} y="76.5" width="9.6" height="7" rx="2.4" {...casing} />
          <path d={`M${x - 6.5} 89 v-2.5 q0 -4 4 -4 h5 q4 0 4 4 v2.5 Z`} {...painted} />
          <path d={`M${x - 6.3} 88.7 h12.6`} stroke="#F4F2FB" strokeWidth="1.8" />
        </g>
      ))}
      <rect x="21.5" y="36" width="5" height="8" {...joint} />
      <rect x="14.5" y="62.5" width="19" height="3.6" rx="1.8" {...joint} />
      <rect x="15.5" y="65.5" width="17" height="3.6" rx="1.8" {...joint} />
      <path d="M12 69 H36 L37 75.5 Q31 79 27 75.5 H21 Q17 79 11 75.5 Z" {...joint} />
      <rect x="5" y="40" width="38" height="24" rx="8" {...casing} />
      <rect x="11" y="45" width="26" height="14" rx="4.5" fill={C.chip} stroke={DEEP} strokeWidth="1.3" />
      <ChestScreen pose={pose} />
      <path d="M8 60.5 v0M40 60.5 v0" stroke={EDGE} strokeWidth="2.2" strokeLinecap="round" />
      {!front && left}
      {!front && right}
      <Head pose={pose} />
      {front && left}
      {front && right}
    </svg>
  );
}

/** Just his face, for small boxes and the back of a card. */
export const RobotFace = ({ pose = "idle", size = 40 }: { pose?: Pose; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flexShrink: 0 }}>
    <Head pose={pose} />
  </svg>
);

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
        <RobotFace size={36} />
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
