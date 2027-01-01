"use client";
import { useState } from "react";
import { AppWindow, Caps, Choice, Main, N } from "./ntKit";

// The fields are the ones the app asks for when an email problem is escalated, and the report follows its
// layout (no-trouble: src/data/workflows/email.json, src/lib/escalationReport.ts). The ticket is made up.

const FIELDS = [
  { label: "Recipient email address", ask: "Which address?", value: "dana@example.com" },
  { label: "Type of email not received", ask: "Which emails?", value: "Password reset" },
  { label: "Sending platform delivery log entry", ask: "What does the log say?", value: "Accepted 09:14, then 550 bounce" },
  { label: "Was address checked on suppression list?", ask: "Is it suppressed?", value: "Yes, removed. Still failing" },
  { label: "Did user check spam and junk folders?", ask: "Did they check junk?", value: "Yes, nothing there" },
  { label: "Are other users on the same domain affected?", ask: "Is it only them?", value: "No, only this user" },
];
const PATH = [
  ["What type of email is not being received?", "Transactional email"],
  ["Has this user ever received emails from the application before?", "Yes, stopped recently"],
  ["Did anything change?", "No changes"],
];
const CHECKS = ["Checked the suppression list", "Checked the delivery logs", "Removed the address and sent a test"];
const CAUSES = [["Email address is on a suppression or bounce list", "high"], ["Email was never sent by the application", "medium"]];
const FORMATS = ["Plain text", "Markdown", "JSON"] as const;
type Format = (typeof FORMATS)[number];

function report(format: Format, filled: boolean[]) {
  const value = (i: number) => (filled[i] ? FIELDS[i].value : "");
  if (format === "JSON")
    return JSON.stringify({
      ticket: "#20417",
      symptom: "Emails not being received",
      details: FIELDS.map((f, i) => ({ label: f.label, value: value(i) || null })),
      path: PATH.map(([question, answer]) => ({ question, answer })),
      checksCompleted: CHECKS,
      likelyCauses: CAUSES.map(([label, likelihood]) => ({ label, likelihood })),
    }, null, 2);
  const md = format === "Markdown";
  const head = (t: string) => (md ? `\n## ${t}` : `\n--- ${t.toUpperCase()} ---`);
  return [
    md ? "# Escalation report" : "=== ESCALATION REPORT ===", "",
    md ? "- **Ticket:** #20417" : "Ticket: #20417",
    md ? "- **Symptom:** Emails not being received" : "Symptom: Emails not being received",
    head("Escalation details"),
    ...FIELDS.map((f, i) => (md ? `### ${f.label}\n${value(i) || "_Not provided_"}` : `${f.label}:\n${value(i) || "(not provided)"}`)),
    head("Investigation path"),
    ...PATH.map(([q, a]) => (md ? `- ${q} **${a}**` : `- ${q} ${a}`)),
    head("Checks completed"),
    ...CHECKS.map((c) => (md ? `- [x] ${c}` : `- ${c}`)),
    head("Likely remaining causes"),
    ...CAUSES.map(([c, l]) => `- ${c}: ${l}`),
  ].join("\n");
}

export default function NoTroubleReportDemo() {
  const [filled, setFilled] = useState<boolean[]>(FIELDS.map(() => false));
  const [format, setFormat] = useState<Format>("Plain text");
  const [sent, setSent] = useState(false);
  const count = filled.filter(Boolean).length;
  const all = count === FIELDS.length;

  return (
    <AppWindow
      label="Demo: hand over everything"
      title="Escalate email delivery failure"
      aside={<span style={{ fontSize: 13, color: N.soft, whiteSpace: "nowrap" }}>{count} of {FIELDS.length}</span>}
      footer={
        sent ? <Main quiet onClick={() => { setSent(false); setFilled(FIELDS.map(() => false)); }}>Start over</Main>
          : <Main disabled={!all} onClick={() => setSent(true)}>{all ? "Hand it to engineering" : `${FIELDS.length - count} left before it's ready`}</Main>
      }
    >
      {sent ? (
        <div className="ntd-in" role="status" style={{ border: `1px solid ${N.good}`, borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <p style={{ fontSize: 17, fontWeight: 600, color: N.good }}>No questions back</p>
          <p style={{ fontSize: 14, lineHeight: 1.5, marginTop: 6 }}>That&apos;s {FIELDS.length} things engineering doesn&apos;t have to ask you, and you don&apos;t have to ask the customer again.</p>
        </div>
      ) : (
        <>
          <p style={{ fontSize: 14, color: N.soft, marginBottom: 8 }}>What engineering will ask. Tap each one to answer it now:</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 18 }}>
            {FIELDS.map((f, i) => (
              <Choice key={f.label} on={filled[i]} pressed={filled[i]} onClick={() => setFilled(filled.map((x, j) => (j === i ? !x : x)))}>
                <span style={{ display: "block", fontSize: 13, fontWeight: 600 }}>{f.ask}</span>
                <span style={{ display: "block", fontSize: 13, color: N.soft, overflowWrap: "anywhere" }}>{filled[i] ? f.value : "Not answered"}</span>
              </Choice>
            ))}
          </div>
        </>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 8 }}>
        <Caps>The report</Caps>
        <div role="group" aria-label="Report format" style={{ display: "flex", gap: 4 }}>
          {FORMATS.map((f) => (
            <button key={f} type="button" className="ntd-btn" aria-pressed={f === format} onClick={() => setFormat(f)} style={{ minHeight: 36, padding: "4px 10px", borderRadius: 8, fontSize: 13, border: `1px solid ${f === format ? N.accent : N.line}`, background: f === format ? N.tint : "transparent", color: N.text }}>{f}</button>
          ))}
        </div>
      </div>
      <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", fontSize: 13, lineHeight: 1.5, fontFamily: "ui-monospace, Consolas, monospace", background: N.panel, border: `1px solid ${N.raised}`, borderRadius: 12, padding: 14 }}>{report(format, filled)}</pre>
      <p style={{ fontSize: 13, color: N.soft, marginTop: 8 }}>The path, checks and causes were filled in by the session.</p>
    </AppWindow>
  );
}
