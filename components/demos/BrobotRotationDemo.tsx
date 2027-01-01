"use client";
import { useState } from "react";
import { Big, C, heavy, Phone } from "./brobotKit";

// The app's rotation (brobot: setTimes and advance in src/lib/routines.ts): repeat turns are spread evenly
// through the others, and only finishing a workout moves the order along.

const DAYS = ["Mon", "Tue", "Wed", "Thu"];
const LIFTS = ["Push day", "Pull day", "Leg day"];

type Use = "once" | "between" | "addon" | "backup";
const USES: { id: Use; label: string; note: string }[] = [
  { id: "once", label: "Once each round", note: "Cardio takes its own turn after leg day." },
  { id: "between", label: "Between every lift", note: "Cardio comes up after each lifting day." },
  { id: "addon", label: "As an add-on", note: "Out of the order. Tack it onto any other workout." },
  { id: "backup", label: "As a backup", note: "Out of the order. It waits for a day when nothing else will happen." },
];

const orderFor = (use: Use) => (use === "between" ? LIFTS.flatMap((l) => [l, "Cardio"]) : use === "once" ? [...LIFTS, "Cardio"] : LIFTS);

type Past = { day: string; text: string; done: boolean };

export default function BrobotRotationDemo() {
  const [use, setUse] = useState<Use>("once");
  const [next, setNext] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [past, setPast] = useState<Past[]>([]);

  const order = orderFor(use);
  const today = order[next];
  const over = past.length >= DAYS.length;

  function pick(u: Use) {
    // Keep the same workout up next when it's still there.
    const at = orderFor(u).indexOf(today);
    setUse(u);
    setNext(at < 0 ? 0 : at);
    setMinutes(0);
  }

  function log(text: string, done: boolean, moves: boolean) {
    setPast([...past, { day: DAYS[past.length], text, done }]);
    if (moves) setNext((next + 1) % order.length);
    setMinutes(0);
  }

  return (
    <Phone
      label="Demo: build a rotation"
      header={
        <div style={{ flexShrink: 0, padding: "15px 16px", background: C.bar, borderBottom: `1px solid ${C.line}`, fontSize: 20, ...heavy }}>Workouts</div>
      }
      footer={
        over ? (
          <Big quiet onClick={() => { setPast([]); setNext(0); }}>Start a new week</Big>
        ) : (
          <div style={{ display: "grid", gap: 8 }}>
            <Big onClick={() => log(minutes ? `${today} + ${minutes} min cardio` : today, true, true)}>
              {DAYS[past.length]}: finish {today}{minutes ? " + cardio" : ""}
            </Big>
            <div style={{ display: "flex", gap: 8 }}>
              <Big quiet onClick={() => log("Skipped", false, false)}>Skip {DAYS[past.length]}</Big>
              {use === "backup" && <Big quiet onClick={() => log("Cardio (backup)", true, false)}>Do the backup</Big>}
            </div>
          </div>
        )
      }
    >
      <div tabIndex={0} role="group" aria-label="Rotation" style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ border: `1.5px solid ${C.field}`, background: C.chip, borderRadius: 20, padding: 14 }}>
          <p style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>How should Cardio be used?</p>
          <div role="group" aria-label="How Cardio is used" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {USES.map((u) => (
              <button
                key={u.id}
                type="button"
                className="bbd-btn"
                aria-pressed={use === u.id}
                onClick={() => pick(u.id)}
                style={{ minHeight: 44, padding: "6px 8px", borderRadius: 13, fontSize: 13, fontWeight: 700, cursor: "pointer", border: `1.5px solid ${use === u.id ? C.accent : C.field}`, background: use === u.id ? C.mine : "transparent", color: use === u.id ? C.onMine : C.soft }}
              >
                {u.label}
              </button>
            ))}
          </div>
          <p style={{ fontSize: 13, color: C.soft, marginTop: 10, lineHeight: 1.4 }}>{USES.find((u) => u.id === use)!.note}</p>
        </div>

        <div>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".06em", color: C.soft, marginBottom: 8 }}>ROTATION ORDER</p>
          <ol style={{ display: "grid", gap: 7, listStyle: "none", margin: 0, padding: 0 }}>
            {order.map((name, i) => {
              const on = i === next && !over;
              return (
                <li key={`${name}-${i}`} style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 46, padding: "6px 14px", borderRadius: 16, border: on ? `2px solid ${C.accent}` : `1.5px solid ${C.field}`, background: on ? C.accentTint : C.chip, transition: "border-color .25s, background .25s" }}>
                  <span aria-hidden="true" style={{ width: 16, fontSize: 18, color: on ? C.accent : C.soft, ...heavy }}>{i + 1}</span>
                  <span style={{ flex: 1, fontSize: 17, ...heavy }}>{name}</span>
                  {on && <span style={{ background: C.accent, color: C.onAccent, borderRadius: 99, padding: "3px 9px", fontSize: 10, fontWeight: 800, letterSpacing: ".07em" }}>UP NEXT</span>}
                </li>
              );
            })}
          </ol>
        </div>

        {use === "addon" && !over && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, border: `1.5px ${minutes ? "solid" : "dashed"} ${C.accentBorder}`, background: minutes ? C.accentTint : "transparent", borderRadius: 16, padding: "6px 6px 6px 14px" }}>
            <span style={{ flex: 1, fontSize: 14, fontWeight: 700 }}>Bonus cardio on {today}</span>
            <Step label="Less cardio" disabled={minutes === 0} onClick={() => setMinutes(minutes - 5)}>−</Step>
            <output aria-live="polite" style={{ minWidth: 48, textAlign: "center", fontSize: 15, color: C.accent, ...heavy }}>{minutes} min</output>
            <Step label="More cardio" disabled={minutes === 30} onClick={() => setMinutes(minutes + 5)}>+</Step>
          </div>
        )}

        <div>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".06em", color: C.soft, marginBottom: 8 }}>THIS WEEK</p>
          <ul aria-live="polite" style={{ display: "grid", gap: 5, listStyle: "none", margin: 0, padding: 0, fontSize: 14 }}>
            {DAYS.map((d, i) => (
              <li key={d} style={{ display: "flex", gap: 12, color: past[i] ? C.text : C.soft }}>
                <span style={{ width: 34, fontWeight: 700 }}>{d}</span>
                <span style={{ color: past[i]?.done ? C.accent : undefined }}>{past[i] ? `${past[i].done ? "✓ " : ""}${past[i].text}` : i === past.length ? "Today" : "Not yet"}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Phone>
  );
}

function Step({ label, children, onClick, disabled }: { label: string; children: string; onClick: () => void; disabled: boolean }) {
  return (
    <button type="button" className="bbd-btn" aria-label={label} onClick={onClick} disabled={disabled} style={{ width: 44, height: 44, fontSize: 22, color: C.text, background: "none", border: "none", cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.35 : 1 }}>
      {children}
    </button>
  );
}
