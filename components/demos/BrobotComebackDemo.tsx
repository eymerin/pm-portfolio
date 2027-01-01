"use client";
import { useState } from "react";
import { Big, BrobotHeader, C, Feed, heavy, Mine, Phone, Reply, Robot, Say, Typing, useLater } from "./brobotKit";

// How he treats missed days (brobot: stageFor in src/lib/trends.ts and the check-in lines in notifications.ts):
// two misses in a row changes his tone, four changes it again, and once you answer he stops counting.
// The total of finished workouts never goes down.

const WINS = 23;
const CASES = [
  { missed: 0, label: "None", streak: 4, hello: "Yo, it's 4:45. **Leg day today, bro.** Home or gym?" },
  { missed: 2, label: "2 in a row", streak: 0, hello: "2 days off, dude, no guilt. What matters is the next one. Every day is a new shot. **Leg day today,** let's go." },
  { missed: 5, label: "5 in a row", streak: 0, hello: "Hey dude, 5 days. Don't beat yourself up. Your wins never reset, so let's add one. New week, clean slate. **Leg day today?**" },
];

type Line = { mine?: boolean; text: string };

export default function BrobotComebackDemo() {
  const [pick, setPick] = useState(2);
  const [lines, setLines] = useState<Line[]>([{ text: CASES[2].hello }]);
  const [step, setStep] = useState<"hello" | "back" | "done">("hello");
  const [typing, setTyping] = useState(false);
  const later = useLater();
  const c = CASES[pick];

  function choose(i: number) {
    setPick(i);
    setLines([{ text: CASES[i].hello }]);
    setStep("hello");
    setTyping(false);
    later(() => {}, 0);
  }

  function say(mine: string, text: string, then: "back" | "done") {
    setLines((l) => [...l, { mine: true, text: mine }]);
    setTyping(true);
    later(() => {
      setTyping(false);
      setLines((l) => [...l, { text }]);
      setStep(then);
    });
  }

  const wins = WINS + (step === "done" ? 1 : 0);
  const streak = c.streak + (step === "done" ? 1 : 0);
  const squares = [...Array<boolean>(5 - c.missed).fill(true), ...Array<boolean>(c.missed).fill(false)];

  return (
    <Phone
      label="Demo: come back after missed days"
      header={<BrobotHeader streak={streak} status="Ready to get after it" />}
      footer={
        step === "hello" ? (
          <div role="group" aria-label="Your reply" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <Reply
              disabled={typing}
              onClick={() => say("Hey. I'm here.", c.missed > 2 ? `**THERE you are.** ${WINS} workouts in the bank and room for one more. Legs, thirty minutes. You in?` : "**Let's go.** Legs, thirty minutes. You in?", "back")}
            >
              Hey. I&apos;m here.
            </Reply>
          </div>
        ) : step === "back" ? (
          <div style={{ display: "grid", gap: 8 }}>
            <Big disabled={typing} onClick={() => say("Did ten minutes.", "Ten minutes, and it's on the board. **That's the one that counts,** bro. Same time tomorrow.", "done")}>Do ten minutes</Big>
            <Big quiet disabled={typing} onClick={() => say("Did all thirty!", "**ALL THIRTY.** I'm telling everyone. Same time tomorrow, my guy.", "done")}>Do all thirty</Big>
          </div>
        ) : (
          <Big quiet onClick={() => choose((pick + 1) % CASES.length)}>Try a different week</Big>
        )
      }
    >
      <div style={{ flexShrink: 0, padding: "12px 14px", borderBottom: `1px solid ${C.line}` }}>
        <p id="bbd-missed" style={{ fontSize: 13, fontWeight: 700, color: C.soft, marginBottom: 8 }}>Workouts missed before today</p>
        <div role="group" aria-labelledby="bbd-missed" style={{ display: "flex", gap: 8 }}>
          {CASES.map((x, i) => (
            <button
              key={x.label}
              type="button"
              className="bbd-btn"
              aria-pressed={pick === i}
              onClick={() => choose(i)}
              style={{ flex: 1, minHeight: 44, borderRadius: 13, fontSize: 14, fontWeight: 700, cursor: "pointer", border: `1.5px solid ${pick === i ? C.accent : C.field}`, background: pick === i ? C.mine : "transparent", color: pick === i ? C.onMine : C.soft }}
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>

      <Feed count={lines.length + (typing ? 1 : 0)}>
        <div style={{ flexShrink: 0, border: `1.5px solid ${C.field}`, background: C.chip, borderRadius: 22, padding: 16, display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ flex: 1 }}>
            <p aria-live="polite" style={{ fontSize: 34, lineHeight: 1, color: C.accent, ...heavy }}>{wins}</p>
            <p style={{ fontSize: 13, color: C.soft, marginTop: 4 }}>workouts finished. This never resets.</p>
            <div role="img" aria-label={`Last five check-ins: ${5 - c.missed} done, ${c.missed} missed. Today: ${step === "done" ? "done" : "open"}`} style={{ display: "flex", gap: 6, marginTop: 12 }}>
              {squares.map((done, i) => (
                <span key={i} style={{ width: 22, height: 22, borderRadius: 7, background: done ? C.accent : "transparent", border: `1.5px solid ${done ? C.accent : "#4A4659"}` }} />
              ))}
              <span style={{ width: 22, height: 22, borderRadius: 7, background: step === "done" ? C.flame : "transparent", border: `2px ${step === "done" ? "solid" : "dashed"} ${C.flame}`, transition: "background .3s" }} />
            </div>
          </div>
          <Robot pose={step === "done" ? "cheer" : step === "back" ? "lift" : "idle"} size={74} />
        </div>
        {lines.map((l, i) => (l.mine ? <Mine key={i}>{l.text}</Mine> : <Say key={`${pick}-${i}`}>{l.text}</Say>))}
        {typing && <Typing />}
      </Feed>
    </Phone>
  );
}
