"use client";
import { useState } from "react";
import { num, Outside, OutsideLabel, Phone, Progress, WEEKDAYS } from "./hubKit";

// The app's Progress page, on Goals (hub: screens/Goals.tsx). How a calorie day counts toward a reward (hub:
// supabase/migrations, hub_private.reward_days): once it's over, within the goal, and at least half of it logged.

type Day = { kcal: number; goal: number };
const LOGS = [
  { kcal: 2050, label: "Logged it all" },
  { kcal: 2640, label: "Went over" },
  { kcal: 600, label: "Forgot to log" },
];
const counts = (d: Day) => d.kcal <= d.goal && d.kcal * 2 >= d.goal;
const fate = (d: Day) =>
  counts(d) ? `${num(d.kcal)} of ${num(d.goal)}. That day counts.`
    : d.kcal > d.goal ? `${num(d.kcal)} is over ${num(d.goal)}, so it doesn't count. You keep the days you already have.`
      : `Only ${num(d.kcal)} logged, under half of ${num(d.goal)}. A day nobody logged doesn't earn anything.`;

export default function HubRewardDemo() {
  const [goal, setGoal] = useState(2200);
  const [past, setPast] = useState<Day[]>([2050, 1980, 2310, 2120].map((kcal) => ({ kcal, goal: 2200 })));
  const [log, setLog] = useState(0);
  const today = past.length;
  const week = past.slice(today - (today % 7));
  const first = today < 7;

  return (
    <Phone
      label="Demo: rewards across apps"
      after={
        <>
          <OutsideLabel>This week&apos;s calories, sent by FreshPrep</OutsideLabel>
          <ul className="mb-3 grid grid-cols-7 gap-1">
            {WEEKDAYS.map((d, i) => {
              const day = week[i];
              const ok = day && counts(day);
              return (
                <li key={d} className="text-center">
                  <span className={`block text-xs ${i === week.length ? "font-bold text-site-ink" : "text-site-muted"}`}>{d}</span>
                  <span aria-hidden="true" className={`mt-1 grid h-8 place-items-center rounded-lg border text-sm font-bold ${ok ? "border-site-action bg-site-action text-site-onaction" : i === week.length ? "border-site-accent" : "border-site-border text-site-muted"}`}>{ok ? "✓" : day ? "–" : ""}</span>
                  <span className="sr-only">{day ? `${num(day.kcal)} calories, ${ok ? "counts" : "doesn't count"}` : i === week.length ? "today, not over yet" : "to come"}</span>
                </li>
              );
            })}
          </ul>
          <p aria-live="polite" className="mb-3 min-h-10 text-sm leading-snug text-site-secondary"><strong className="text-site-ink">{WEEKDAYS[(today - 1) % 7]}:</strong> {fate(past[today - 1])}</p>
          <div role="group" aria-label={`How ${WEEKDAYS[today % 7]} went`} className="mb-2 flex gap-2">
            {LOGS.map((l, i) => <Outside key={l.label} pressed={i === log} onClick={() => setLog(i)}>{l.label}</Outside>)}
          </div>
          <div className="flex"><Outside main onClick={() => { setPast([...past, { kcal: LOGS[log].kcal, goal }]); setLog(0); }}>End {WEEKDAYS[today % 7]} at {num(LOGS[log].kcal)} cal</Outside></div>
        </>
      }
    >
      <Progress
        start="goals" today={today} goal={goal} onGoal={setGoal}
        week={{ ...(first ? { workouts: 3, practice: 2, meals: 6 } : { workouts: 0, practice: 0, meals: 0 }), within: week.filter(counts).length, logged: week.length }}
        totals={{ calories: past.filter(counts).length, workouts: 3, practice: 2 }}
      />
    </Phone>
  );
}
