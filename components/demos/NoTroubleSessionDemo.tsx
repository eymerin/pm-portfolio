"use client";
import { useEffect, useRef, useState } from "react";
import { AppWindow, Caps, Choice, Main, N } from "./ntKit";
import { WORKFLOWS, type Level, type Workflow } from "./ntWorkflows";

// Plays the app's real email workflows. Causes are worked out from the answers still on the path, as the app
// does, so going back undoes an answer's effect (no-trouble: src/store/sessionStore.ts).

type Visit = { flow: string; step: string; answer?: string; done: string[] };
const ORDER: Level[] = ["high", "medium", "low", "eliminated"];
const LOOK: Record<Level, { label: string; color: string; width: string }> = {
  high: { label: "High", color: N.high, width: "100%" },
  medium: { label: "Medium", color: N.medium, width: "60%" },
  low: { label: "Low", color: N.soft, width: "25%" },
  eliminated: { label: "Ruled out", color: N.soft, width: "0%" },
};
const flowOf = (id: string) => WORKFLOWS.find((w) => w.id === id)!;
const FIRST: Visit = { flow: "email-not-received", step: flowOf("email-not-received").startStepId, done: [] };

function levels(flow: Workflow, path: Visit[]) {
  const now = new Map<string, Level>(flow.causes.map((c) => [c.id, c.initialLikelihood]));
  for (const v of path) {
    if (v.flow !== flow.id || !v.answer) continue;
    const step = flow.steps[v.step];
    if (step.type !== "question") continue;
    for (const e of step.answers.find((a) => a.id === v.answer)?.causeEffects ?? []) now.set(e.causeId, e.newLikelihood);
  }
  return now;
}

export default function NoTroubleSessionDemo() {
  const [path, setPath] = useState<Visit[]>([FIRST]);
  const body = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const here = path[path.length - 1];
  const flow = flowOf(here.flow);
  const step = flow.steps[here.step];
  const now = levels(flow, path);
  const rank = [...flow.causes].sort((a, b) => ORDER.indexOf(now.get(a.id)!) - ORDER.indexOf(now.get(b.id)!)).map((c) => c.id);
  const answers = path.filter((v) => v.answer).length;
  const checks = path.reduce((n, v) => n + v.done.length, 0);

  useEffect(() => {
    if (moved.current) body.current?.focus({ preventScroll: true });
  }, [path.length]);

  function go(next: string, answer?: string, to = here.flow) {
    moved.current = true;
    setPath([...path.slice(0, -1), { ...here, answer }, { flow: to, step: next, done: [] }]);
  }
  function back() {
    const kept = path.slice(0, -1);
    const last = kept[kept.length - 1];
    setPath([...kept.slice(0, -1), { ...last, answer: undefined }]);
  }
  const tick = (id: string) =>
    setPath([...path.slice(0, -1), { ...here, done: here.done.includes(id) ? here.done.filter((d) => d !== id) : [...here.done, id] }]);

  return (
    <AppWindow
      label="Demo: ask one thing at a time"
      title={flow.label}
      aside={<span style={{ fontSize: 13, color: N.soft, whiteSpace: "nowrap" }}>Ticket #20417</span>}
      footer={path.length > 1 ? <Main quiet onClick={back}>Back: undo the last step</Main> : <p style={{ fontSize: 14, color: N.soft, textAlign: "center", padding: "11px 0" }}>Pick an answer and watch the causes move.</p>}
    >
      <div style={{ border: `1px solid ${N.raised}`, borderRadius: 12, background: N.panel, padding: "12px 14px", marginBottom: 18 }}>
        <Caps>Likely causes</Caps>
        <ul className="ntd-causes" style={{ position: "relative", height: `calc(${flow.causes.length} * var(--row))`, marginTop: 6 }}>
          {flow.causes.map((c) => {
            const level = now.get(c.id)!;
            const look = LOOK[level];
            const out = level === "eliminated";
            return (
              <li key={`${flow.id}-${c.id}`} className="ntd-move" style={{ position: "absolute", insetInline: 0, top: 0, height: "var(--row)", paddingTop: 5, transform: `translateY(calc(${rank.indexOf(c.id)} * var(--row)))` }}>
                <span style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 13, lineHeight: "17px" }}>
                  <span className="ntd-cause" style={{ minWidth: 0, color: out ? N.soft : N.text, textDecoration: out ? "line-through" : "none" }}>{c.label}</span>
                  <span style={{ flexShrink: 0, fontWeight: 600, color: look.color }}>{look.label}</span>
                </span>
                <span aria-hidden="true" style={{ display: "block", height: 3, marginTop: 3, borderRadius: 9, background: N.raised }}>
                  <span className="ntd-move" style={{ display: "block", height: "100%", borderRadius: 9, width: look.width, background: look.color }} />
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div ref={body} tabIndex={-1} key={`${path.length}-${here.step}`} className="ntd-in" style={{ outline: "none" }}>
        <Caps color={N.accent}>{step.type === "question" ? "Question" : step.type === "checks" ? "Checks" : step.type === "handoff" ? "Move to another workflow" : step.type === "escalate" ? "Escalation" : "Resolved"} · Step {path.length}</Caps>
        <h4 style={{ fontSize: 17, lineHeight: 1.35, fontWeight: 600, margin: "4px 0 12px" }}>{step.type === "question" ? step.question : step.title}</h4>

        {step.type === "question" && (
          <div style={{ display: "grid", gap: 8 }}>
            {step.answers.map((a) => <Choice key={a.id} onClick={() => go(a.nextStepId, a.id)}>{a.text}</Choice>)}
          </div>
        )}

        {step.type === "checks" && (
          <div style={{ display: "grid", gap: 8 }}>
            {step.items.map((i) => {
              const on = here.done.includes(i.id);
              return (
                <Choice key={i.id} on={on} pressed={on} onClick={() => tick(i.id)}>
                  <span style={{ display: "flex", gap: 10 }}>
                    <span aria-hidden="true" style={{ flexShrink: 0, width: 18, height: 18, marginTop: 1, borderRadius: 5, border: `1.5px solid ${on ? N.accent : N.soft}`, background: on ? N.action : "transparent", color: "#FFF", fontSize: 12, lineHeight: "15px", textAlign: "center" }}>{on ? "✓" : ""}</span>
                    <span>
                      <span style={{ display: "block", fontWeight: 600 }}>{i.label}</span>
                      <span style={{ display: "block", fontSize: 13, color: N.soft, marginTop: 4 }}>{i.why}</span>
                    </span>
                  </span>
                </Choice>
              );
            })}
            <Main quiet={here.done.length < step.items.length} onClick={() => go(step.nextStepId)}>{here.done.length < step.items.length ? "Continue anyway" : "Continue"}</Main>
          </div>
        )}

        {step.type === "handoff" && (
          <div style={{ display: "grid", gap: 8 }}>
            <p style={{ fontSize: 14, lineHeight: 1.5, color: N.soft }}>{step.description} Your answers, checks, notes and prior attempts carry over.</p>
            {step.targets.map((t) => <Choice key={t.symptomId} onClick={() => go(flowOf(t.symptomId).startStepId, undefined, t.symptomId)}>{t.when}</Choice>)}
            <Choice onClick={() => go(step.fallbackStepId)}>{step.fallbackLabel}</Choice>
          </div>
        )}

        {(step.type === "resolution" || step.type === "escalate") && (
          <div style={{ display: "grid", gap: 12, fontSize: 14, lineHeight: 1.5 }}>
            <p>{step.type === "resolution" ? step.summary : step.reason}</p>
            <p style={{ color: N.good }}>Kept for the next person: {answers} {answers === 1 ? "answer" : "answers"} and {checks} {checks === 1 ? "check" : "checks"}.</p>
            <Main onClick={() => { moved.current = true; setPath([FIRST]); }}>Start over</Main>
          </div>
        )}
      </div>
    </AppWindow>
  );
}
