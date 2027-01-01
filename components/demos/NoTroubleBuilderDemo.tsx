"use client";
import { useState } from "react";
import { AppWindow, Caps, Main, N } from "./ntKit";

// The app's own rules for a draft, on a small made-up workflow (no-trouble: src/lib/builder/checkWorkflow.ts).

type Link = { id: string; text: string };
const STEPS: { n: number; kind: string; text: string; links: Link[] }[] = [
  { n: 1, kind: "Question", text: "Does every invoice fail to download, or just one?", links: [{ id: "every", text: "Every invoice" }, { id: "one", text: "Just one" }] },
  { n: 2, kind: "Checks", text: "Check that invoice", links: [{ id: "checks", text: "Then" }] },
  { n: 3, kind: "Question", text: "Does it download now?", links: [{ id: "yes", text: "Yes" }, { id: "no", text: "No" }] },
  { n: 4, kind: "Resolved", text: "Invoice downloads again", links: [] },
  { n: 5, kind: "Escalation", text: "Send to billing engineering", links: [] },
];
const START: Record<string, number> = { every: 0, one: 2, checks: 3, yes: 4, no: 1 };

type Problem = { step: number; text: string; tip?: boolean };

function check(to: Record<string, number>): Problem[] {
  const found: Problem[] = [];
  const out = (n: number) => STEPS[n - 1].links.map((l) => to[l.id]).filter((t) => t > 0);
  const reached = new Set<number>();
  const loops = new Map<number, number[]>();
  const walk = (n: number, trail: number[]) => {
    if (trail.includes(n)) {
      loops.set(trail[trail.length - 1], [...trail.slice(trail.indexOf(n)), n]);
      return;
    }
    reached.add(n);
    out(n).forEach((t) => walk(t, [...trail, n]));
  };
  walk(1, []);
  for (const s of STEPS) {
    if (!reached.has(s.n)) found.push({ step: s.n, text: "Nothing leads to this step. Link another step to it." });
    s.links.forEach((l, i) => {
      if (!to[l.id]) found.push({ step: s.n, text: `Choose where answer ${i + 1} goes.` });
    });
    const loop = loops.get(s.n);
    if (loop) found.push({ step: s.n, text: `This step leads back to step ${loop[0]}, so the session would loop (${loop.join(" to ")}).` });
  }
  if (!reached.has(5)) found.push({ step: 0, tip: true, text: "No path ends in an escalation. Add one for when nothing fixes it." });
  return found;
}

export default function NoTroubleBuilderDemo() {
  const [to, setTo] = useState(START);
  const [published, setPublished] = useState(false);
  const problems = check(to);
  const errors = problems.filter((p) => !p.tip);
  const ready = errors.length === 0;

  return (
    <AppWindow
      label="Demo: fix a workflow before it ships"
      title="Invoice won't download"
      aside={<span style={{ fontSize: 13, fontWeight: 600, color: published ? N.good : N.soft }}>{published ? "Published" : "Draft"}</span>}
      footer={published ? <Main quiet onClick={() => { setTo(START); setPublished(false); }}>Start over</Main> : <Main disabled={!ready} onClick={() => setPublished(true)}>{ready ? "Publish" : "Can't publish yet"}</Main>}
    >
      <div role="status" style={{ border: `1px solid ${ready ? N.good : N.high}`, borderRadius: 12, padding: "12px 14px", marginBottom: 16 }}>
        <p style={{ fontSize: 14, fontWeight: 600, color: ready ? N.good : N.bad }}>
          {published ? "Live in search and on Home. This version is saved, so you can come back to it." : ready ? "Ready to publish" : `${errors.length} ${errors.length === 1 ? "thing" : "things"} to fix before you can publish`}
        </p>
        {!published && problems.length > 0 && (
          <ul style={{ display: "grid", gap: 6, marginTop: 8, fontSize: 14, lineHeight: 1.45 }}>
            {problems.map((p) => <li key={`${p.step}-${p.text}`}><strong>{p.step ? `Step ${p.step}: ` : "Tip: "}</strong>{p.text}</li>)}
          </ul>
        )}
      </div>

      <ol style={{ display: "grid", gap: 10 }}>
        {STEPS.map((s) => {
          const bad = errors.some((p) => p.step === s.n);
          return (
            <li key={s.n} style={{ border: `1px solid ${bad ? N.high : N.raised}`, borderRadius: 12, background: N.panel, padding: "12px 14px" }}>
              <Caps color={N.accent}>{s.n}. {s.kind}</Caps>
              <p style={{ fontSize: 14, fontWeight: 600, margin: "2px 0 0" }}>{s.text}</p>
              {s.links.map((l) => (
                <label key={l.id} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "4px 10px", marginTop: 8, fontSize: 14 }}>
                  <span>{l.text}</span>
                  <select
                    className="ntd-btn" value={to[l.id]} disabled={published} onChange={(e) => setTo({ ...to, [l.id]: Number(e.target.value) })}
                    aria-label={`Step ${s.n}, ${l.text}: goes to`}
                    style={{ width: 190, maxWidth: "100%", minHeight: 44, padding: "0 8px", borderRadius: 8, border: `1px solid ${to[l.id] ? N.line : N.high}`, background: N.raised, color: N.text, fontSize: 14 }}
                  >
                    <option value={0}>Choose a step</option>
                    {STEPS.filter((t) => t.n !== s.n).map((t) => <option key={t.n} value={t.n}>{t.n}. {t.text}</option>)}
                  </select>
                </label>
              ))}
            </li>
          );
        })}
      </ol>
    </AppWindow>
  );
}
