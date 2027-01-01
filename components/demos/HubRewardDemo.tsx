"use client";
import { useState } from "react";
import { Bar, Caps, H, HubButton, HubWindow, Panel, Pill } from "./hubKit";

// How a calorie day counts toward a reward (hub: supabase/migrations, hub_private.reward_days): once it's over,
// within the goal, and at least half of it logged. Ready rewards wait until they're used.

const GOAL = 2200;
const TARGET = 5;
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const LOGS = [
  { kcal: 2050, label: "Logged it all" },
  { kcal: 2640, label: "Went over" },
  { kcal: 600, label: "Forgot to log" },
];
const counts = (kcal: number) => kcal <= GOAL && kcal * 2 >= GOAL;
const n = (x: number) => x.toLocaleString("en-US");

export default function HubRewardDemo() {
  const [past, setPast] = useState<number[]>([2050, 1980, 2310, 2120]);
  const [today, setToday] = useState(0);
  const [used, setUsed] = useState(0);
  const good = past.filter(counts).length;
  const ready = Math.floor(good / TARGET) - used;
  const toward = good % TARGET;
  const last = past[past.length - 1];
  const week = Math.floor(past.length / 7) * 7;
  const log = LOGS[today].kcal;

  function end() {
    setPast([...past, log]);
    setToday(0);
  }
  const why = counts(last)
    ? `${n(last)} of ${n(GOAL)}. That day counts.`
    : last > GOAL
      ? `${n(last)} is over ${n(GOAL)}, so it doesn't count. You keep the days you already have.`
      : `Only ${n(last)} logged, under half of ${n(GOAL)}. A day nobody logged doesn't earn anything.`;

  return (
    <HubWindow label="Rewards across apps" title="Rewards" aside={<span style={{ fontSize: 13, color: H.boxText }}>Goal {n(GOAL)} cal</span>}
      footer={
        <div style={{ display: "grid", gap: 10 }}>
          <div role="group" aria-label="How today went" style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {LOGS.map((l, i) => <Pill key={l.label} on={i === today} onClick={() => setToday(i)}>{l.label}</Pill>)}
          </div>
          <HubButton onClick={end}>End {DAYS[past.length % 7]} at {n(log)} cal</HubButton>
        </div>
      }
    >
      <div style={{ display: "grid", gap: 12 }}>
        <div aria-live="polite">
          {ready > 0 ? (
            <div className="hbd-in" style={{ borderRadius: 24, padding: 16, border: `1px solid ${H.amber}`, background: H.amberBox }}>
              <Caps color={H.amberText}>{ready > 1 ? `${ready} ready` : "Ready"}</Caps>
              <p style={{ fontSize: 24, fontWeight: 700, margin: "4px 0", color: H.amberText }}>Takeout night</p>
              <p style={{ fontSize: 14, color: H.amberText, marginBottom: 12 }}>You earned it. It waits here until you want it.</p>
              <HubButton amber onClick={() => setUsed(used + 1)}>Use it</HubButton>
            </div>
          ) : (
            <Panel style={{ borderRadius: 24, padding: 16 }}>
              <Caps>Working toward</Caps>
              <p style={{ fontSize: 24, fontWeight: 700, margin: "4px 0" }}>Takeout night</p>
              {used > 0 && <p style={{ fontSize: 14, color: H.muted }}>Used {used === 1 ? "once" : `${used} times`}. Enjoy it.</p>}
            </Panel>
          )}
        </div>

        <Panel>
          <p style={{ fontSize: 15, marginBottom: 10 }}><strong style={{ fontSize: 22 }}>{toward}</strong> of {TARGET} days within calories</p>
          <Bar part={toward / TARGET} />
          <p style={{ fontSize: 13, color: H.muted, marginTop: 10, lineHeight: 1.45 }}>FreshPrep sends the calories. The Hub keeps the count, since a meal app has no business deciding when you get takeout.</p>
        </Panel>

        <Panel>
          <Caps>Week {week / 7 + 1}</Caps>
          <ul style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginTop: 10 }}>
            {DAYS.map((d, i) => {
              const k = past[week + i];
              const over = k !== undefined;
              const ok = over && counts(k);
              const now = week + i === past.length;
              return (
                <li key={d} aria-label={`${d}: ${over ? `${n(k)} calories, ${ok ? "counts" : "doesn't count"}` : now ? "today, not over yet" : "to come"}`} style={{ textAlign: "center" }}>
                  <span aria-hidden="true" style={{ display: "block", fontSize: 12, color: now ? H.text : H.muted, fontWeight: now ? 700 : 400, marginBottom: 6 }}>{d}</span>
                  <span aria-hidden="true" className="hbd-move" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 34, borderRadius: 17, fontSize: 15, fontWeight: 700, background: ok ? H.accent : over ? H.raised : "transparent", color: ok ? H.ink : H.muted, border: `1.5px solid ${ok || now ? H.accent : H.line}` }}>{ok ? "✓" : over ? "–" : ""}</span>
                </li>
              );
            })}
          </ul>
          <p aria-live="polite" style={{ fontSize: 14, lineHeight: 1.45, marginTop: 12 }}>{DAYS[(past.length - 1) % 7]}: {why}</p>
          <p style={{ fontSize: 13, color: H.muted, marginTop: 6 }}>Today counts once it&apos;s over.</p>
        </Panel>
      </div>
    </HubWindow>
  );
}
