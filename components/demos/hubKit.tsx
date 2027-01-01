"use client";
import type { ReactNode } from "react";
import AppMark from "@/components/ui/AppMark";

// Shared look for the Hub demos: the app's own colors and shapes (hub: app/tailwind.config.js, src/components/ui.tsx).
// Everything here runs on the page with made-up names. Nothing signs in, calls an AI or sends anything.

export const H = {
  bg: "#111113",
  bar: "#0F1E30",
  surface: "#18191B",
  raised: "#212225",
  line: "#363A3F",
  outline: "#696E77",
  text: "#EDEEF0",
  muted: "#B0B4BA",
  accent: "#70B8FF",
  ink: "#10120E",
  box: "#0D2847",
  boxText: "#C2E6FF",
  amber: "#FFCA16",
  amberBox: "#302008",
  amberText: "#FFE7B3",
  good: "#3DD68C",
};

export type HubApp = "brobot" | "freshprep" | "makeperfect" | "recipe-swipe";
export const APPS: Record<HubApp, { name: string; box: string; ink: string }> = {
  brobot: { name: "Brobot", box: "#33255B", ink: "#BAA7FF" },
  freshprep: { name: "FreshPrep", box: "#193B2D", ink: "#3DD68C" },
  makeperfect: { name: "MakePerfect", box: "#360D0A", ink: "#EE2E24" },
  "recipe-swipe": { name: "Recipe Swipe", box: "#331E0B", ink: "#FFA057" },
};

/** An app's launcher icon. Recipe Swipe has no page on this site, so its icon is drawn here. */
export function AppIcon({ app, size = 32 }: { app: HubApp | "hub"; size?: number }) {
  if (app !== "recipe-swipe") return <AppMark slug={app} size={size} />;
  return (
    <svg width={size} height={size} viewBox="18 18 72 72" aria-hidden="true" style={{ borderRadius: "28%", flexShrink: 0 }}>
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
  );
}

/** The app window: fixed height like the other case study demos, scrolling inside. */
export function HubWindow({ label, title, aside, children, footer }: { label: string; title: string; aside?: ReactNode; children: ReactNode; footer?: ReactNode }) {
  return (
    <section
      aria-label={label}
      style={{ position: "relative", height: 720, display: "flex", flexDirection: "column", background: H.bg, borderRadius: 12, overflow: "hidden", border: `1px solid ${H.line}`, color: H.text, colorScheme: "dark" }}
    >
      <style>{`
        @keyframes hbd-in { from { transform: translateY(8px); opacity: 0 } }
        @keyframes hbd-open { from { transform: scale(.94); opacity: 0 } }
        .hbd-in { animation: hbd-in .24s cubic-bezier(.2, 0, 0, 1) }
        .hbd-open { animation: hbd-open .22s cubic-bezier(.2, 0, 0, 1) }
        .hbd-move { transition: width .4s cubic-bezier(.2, 0, 0, 1), background-color .3s }
        .hbd-btn { cursor: pointer; transition: border-color .15s, background-color .15s }
        .hbd-btn:hover:not(:disabled) { border-color: ${H.accent} }
        .hbd-btn:disabled { cursor: default }
        .hbd-btn:focus-visible, .hbd-scroll:focus-visible { outline: 2px solid ${H.accent}; outline-offset: 2px }
        .hbd-scroll:focus-visible { outline-offset: -2px }
        @media (prefers-reduced-motion: reduce) { .hbd-in, .hbd-open { animation: none } .hbd-move, .hbd-btn { transition: none } }
      `}</style>
      <div style={{ flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, minHeight: 56, padding: "8px 16px", background: H.bar, borderBottom: `1px solid ${H.line}` }}>
        <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 17, fontWeight: 700 }}>
          <AppIcon app="hub" size={30} />
          {title}
        </span>
        {aside}
      </div>
      <div className="hbd-scroll" role="group" aria-label={`${title}, content`} tabIndex={0} style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: 14 }}>{children}</div>
      {footer && <div style={{ flexShrink: 0, background: H.surface, borderTop: `1px solid ${H.line}`, padding: 14 }}>{footer}</div>}
    </section>
  );
}

export function Panel({ children, style, className }: { children: ReactNode; style?: React.CSSProperties; className?: string }) {
  return <div className={className} style={{ background: H.surface, border: `1px solid ${H.line}`, borderRadius: 20, padding: 14, ...style }}>{children}</div>;
}

export function Caps({ children, color = H.muted }: { children: ReactNode; color?: string }) {
  return <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color }}>{children}</p>;
}

export function HubButton({ children, onClick, disabled, quiet, amber, label }: { children: ReactNode; onClick: () => void; disabled?: boolean; quiet?: boolean; amber?: boolean; label?: string }) {
  const plain = quiet || disabled;
  return (
    <button
      type="button" className="hbd-btn" onClick={onClick} disabled={disabled} aria-label={label}
      style={{ width: "100%", minHeight: 46, padding: "10px 14px", borderRadius: 16, border: `1px solid ${plain ? H.line : amber ? H.amber : H.accent}`, background: plain ? H.raised : amber ? H.amber : H.accent, color: disabled ? H.muted : quiet ? H.text : H.ink, fontSize: 15, fontWeight: 600, lineHeight: 1.3 }}
    >
      {children}
    </button>
  );
}

/** A pill that's on or off. */
export function Pill({ children, on, onClick }: { children: ReactNode; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button" className="hbd-btn" aria-pressed={on} onClick={onClick}
      style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, minHeight: 36, padding: "5px 11px", borderRadius: 18, border: `1px solid ${on ? H.accent : H.line}`, background: on ? H.box : H.raised, color: on ? H.boxText : H.muted, fontSize: 13, fontWeight: 600 }}
    >
      {children}
    </button>
  );
}

export function Bar({ part, color = H.accent }: { part: number; color?: string }) {
  return (
    <div aria-hidden="true" style={{ height: 8, borderRadius: 4, background: H.raised, overflow: "hidden" }}>
      <div className="hbd-move" style={{ height: "100%", width: `${Math.min(1, part) * 100}%`, borderRadius: 4, background: color }} />
    </div>
  );
}
