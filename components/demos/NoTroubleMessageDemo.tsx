"use client";
import { useState } from "react";
import { AppWindow, Caps, Choice, N } from "./ntKit";

// The suggestions are what the app's own matcher gave for these messages (no-trouble: src/lib/matchMessage.ts),
// saved here so the demo needs no model. Rerun it there before changing a message.

type Match = { area: string; name: string; because: string };
type Message = { id: string; label: string; text: string; heading: string; matches: Match[]; error?: string; note: string };

const MESSAGES: Message[] = [
  {
    id: "junk",
    label: "Invoices in junk",
    text: "Hi team,\n\nSince Monday our invoices are ending up in customers' junk folders. We moved to our own domain last week, could that be it?",
    heading: "Best match",
    matches: [{ area: "Email Delivery", name: "Emails going to spam", because: "Since Monday our invoices are ending up in customers' junk folders." }],
    note: "The customer never said “spam.” It fits anyway.",
  },
  {
    id: "login",
    label: "Can't log in",
    text: "Hi there. Nobody in our Denver office can log in since this morning. They click the company sign-in button and get AADSTS50011. The rest of us are fine.",
    heading: "Best match",
    matches: [{ area: "Authentication", name: "SSO failure", because: "They click the company sign-in button and get AADSTS50011." }],
    error: "AADSTS50011: Redirect URI mismatch",
    note: "It spotted the error code too, and links to what it means.",
  },
  {
    id: "slow",
    label: "Slow, then blank",
    text: "Morning! The app is really slow today. The reports page takes about a minute to load and then sometimes it just goes blank.",
    heading: "Could be one of these",
    matches: [
      { area: "Network & Connectivity", name: "Requests timing out or very slow", because: "The reports page takes about a minute to load and then sometimes it just goes blank." },
      { area: "Performance", name: "App is slow", because: "The app is really slow today." },
      { area: "Browser & Caching", name: "Page blank or not loading", because: "The reports page takes about a minute to load and then sometimes it just goes blank." },
    ],
    note: "More than one thing could be true, so it offers all three, best first.",
  },
  {
    id: "refund",
    label: "Wants a refund",
    text: "Hello, we ordered five extra seats by mistake. Could we get a refund for those please? Thanks so much.",
    heading: "No clear match",
    matches: [],
    note: "Nothing is broken here, so it doesn't pretend to know.",
  },
];

export default function NoTroubleMessageDemo() {
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState("");
  const m = MESSAGES[at];

  return (
    <AppWindow label="Demo: start from the message" title="What's going wrong?">
      <p style={{ fontSize: 14, color: N.soft, marginBottom: 8 }}>Pick a customer&apos;s message:</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
        {MESSAGES.map((x, i) => (
          <Choice key={x.id} on={i === at} pressed={i === at} onClick={() => { setAt(i); setPicked(""); }}>{x.label}</Choice>
        ))}
      </div>

      <div style={{ border: `1px solid ${N.line}`, borderRadius: 12, background: N.panel, padding: 14 }}>
        <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Customer&apos;s message</p>
        <p key={m.id} className="ntd-in" style={{ whiteSpace: "pre-line", minHeight: 108, fontSize: 14, lineHeight: 1.5, background: N.raised, border: `1px solid ${N.line}`, borderRadius: 10, padding: 12 }}>{m.text}</p>
        <p style={{ fontSize: 13, color: N.soft, margin: "8px 0 16px" }}>Read on this page. Never sent anywhere.</p>

        <div aria-live="polite">
          <Caps>{m.heading}</Caps>
          <div key={m.id} className="ntd-in" style={{ display: "grid", gap: 8, marginTop: 8 }}>
            {m.matches.map((x) => (
              <Choice key={x.name} on={picked === x.name} pressed={picked === x.name} onClick={() => setPicked(x.name)}>
                <span style={{ display: "block", fontWeight: 600 }}>{x.name}</span>
                <span style={{ display: "block", fontSize: 13, color: N.soft }}>{x.area}</span>
                <span style={{ display: "block", fontSize: 13, color: N.soft, fontStyle: "italic", marginTop: 4 }}>“{x.because}”</span>
              </Choice>
            ))}
            {m.error && (
              <Choice on={picked === m.error} pressed={picked === m.error} onClick={() => setPicked(m.error!)}>
                <span style={{ display: "block", fontWeight: 600, overflowWrap: "anywhere" }}>{m.error}</span>
                <span style={{ display: "block", fontSize: 13, color: N.soft }}>In the message. Opens the error library.</span>
              </Choice>
            )}
            <Choice on={picked === "triage"} pressed={picked === "triage"} onClick={() => setPicked("triage")}>
              <span style={{ display: "block", fontWeight: 600 }}>{m.matches.length ? "None of these: start triage" : "Start triage"}</span>
              <span style={{ display: "block", fontSize: 13, color: N.soft }}>A few questions to narrow it down</span>
            </Choice>
          </div>
          <p style={{ marginTop: 14, fontSize: 14, lineHeight: 1.5, color: picked ? N.good : N.text }}>
            {picked === "triage" ? "Triage opens, with the message saved in the notes." : picked && picked === m.error ? "The error library opens, with its causes and fixes." : picked ? `${picked} opens, with the message saved in the notes.` : m.note}
          </p>
        </div>
      </div>
    </AppWindow>
  );
}
