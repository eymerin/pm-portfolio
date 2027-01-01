"use client";
import type { ReactNode } from "react";

// Shared look for the No Trouble demos: the app's own colors and shapes (no-trouble: tailwind.config.js,
// src/components/session). Everything here runs on the page. Nothing calls an AI or sends anything.

export const N = {
  page: "#09090B",
  panel: "#18181B",
  raised: "#27272A",
  line: "#3F3F46",
  soft: "#A1A1AA",
  text: "#F4F4F5",
  accent: "#818CF8",
  action: "#4F46E5",
  tint: "#1E1D3A",
  high: "#F87171",
  medium: "#FBBF24",
  good: "#34D399",
  bad: "#FCA5A5",
};

/** The app window: fixed height like the other case study demos, scrolling inside. */
export function AppWindow({ label, title, aside, children, footer }: { label: string; title: string; aside?: ReactNode; children: ReactNode; footer?: ReactNode }) {
  return (
    <section
      aria-label={label}
      style={{ height: 720, display: "flex", flexDirection: "column", background: N.page, borderRadius: 12, overflow: "hidden", border: `1px solid ${N.line}`, color: N.text, colorScheme: "dark" }}
    >
      <style>{`
        @keyframes ntd-in { from { transform: translateY(8px); opacity: 0 } }
        .ntd-in { animation: ntd-in .24s cubic-bezier(.2, 0, 0, 1) }
        .ntd-move { transition: transform .4s cubic-bezier(.2, 0, 0, 1), width .4s cubic-bezier(.2, 0, 0, 1), background-color .3s }
        .ntd-btn { cursor: pointer; transition: border-color .15s, background-color .15s }
        .ntd-btn:hover:not(:disabled) { border-color: ${N.accent} }
        .ntd-btn:disabled { cursor: default }
        .ntd-btn:focus-visible, .ntd-scroll:focus-visible { outline: 2px solid ${N.accent}; outline-offset: 2px }
        .ntd-scroll:focus-visible { outline-offset: -2px }
        .ntd-causes { --row: 32px }
        .ntd-cause { overflow: hidden; text-overflow: ellipsis; white-space: nowrap }
        @media (max-width: 479px) { .ntd-causes { --row: 50px } .ntd-cause { white-space: normal; min-height: 34px } }
        @media (prefers-reduced-motion: reduce) { .ntd-in { animation: none } .ntd-move, .ntd-btn { transition: none } }
      `}</style>
      <div style={{ flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, minHeight: 52, padding: "8px 16px", background: N.panel, borderBottom: `1px solid ${N.raised}` }}>
        <span style={{ fontSize: 15, fontWeight: 600 }}>{title}</span>
        {aside}
      </div>
      <div className="ntd-scroll" role="group" aria-label={`${title}, content`} tabIndex={0} style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: 16 }}>{children}</div>
      {footer && <div style={{ flexShrink: 0, background: N.panel, borderTop: `1px solid ${N.raised}`, padding: 14 }}>{footer}</div>}
    </section>
  );
}

export function Caps({ children, color = N.soft }: { children: ReactNode; color?: string }) {
  return <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color }}>{children}</p>;
}

export function Choice({ children, onClick, on, pressed }: { children: ReactNode; onClick: () => void; on?: boolean; pressed?: boolean }) {
  return (
    <button
      type="button" className="ntd-btn" onClick={onClick} aria-pressed={pressed}
      style={{ width: "100%", minHeight: 46, textAlign: "left", padding: "10px 14px", borderRadius: 12, border: `1px solid ${on ? N.accent : N.line}`, background: on ? N.tint : N.raised, color: N.text, fontSize: 14, lineHeight: 1.4 }}
    >
      {children}
    </button>
  );
}

export function Main({ children, onClick, disabled, quiet }: { children: ReactNode; onClick: () => void; disabled?: boolean; quiet?: boolean }) {
  const plain = quiet || disabled;
  return (
    <button
      type="button" className="ntd-btn" onClick={onClick} disabled={disabled}
      style={{ width: "100%", minHeight: 46, padding: "10px 16px", borderRadius: 10, border: `1px solid ${plain ? N.line : N.action}`, background: plain ? N.raised : N.action, color: disabled ? N.soft : "#FFFFFF", fontSize: 15, fontWeight: 600 }}
    >
      {children}
    </button>
  );
}
