"use client";
import { useState } from "react";
import { BrobotHeader, Big, C, Feed, heavy, Mine, Phone, Pill, Reply, Robot, Say, Typing, useLater } from "./brobotKit";

// Follows the app's own rules (brobot: src/lib/effort.ts and trimExercises in routines.ts): a complaint gets one
// real push, then drops one step; asking for a length gets a yes straight away; ten minutes is his lowest offer.
// Once you're in on a shorter one, he tries once to win the next step back up.
// The replies are written for this demo. The app's come from Claude.

const LADDER = [30, 20, 15, 10];
const PER_SET = 1.9;

type Move = { name: string; sets: number; reps: number; load: "heavy" | "other"; was?: number };
const PUSH: Move[] = [
  { name: "DB bench press", sets: 4, reps: 10, load: "heavy" },
  { name: "Incline DB press", sets: 3, reps: 10, load: "other" },
  { name: "Seated DB shoulder press", sets: 3, reps: 10, load: "other" },
  { name: "Tower dips", sets: 3, reps: 12, load: "other" },
  { name: "DB lateral raises", sets: 3, reps: 15, load: "other" },
];

/** Cut to the time: keep the order, drop a set from each, stop when it's full. */
function trim(minutes: number): Move[] {
  if (minutes >= 30) return PUSH;
  const tiny = minutes < 10;
  let left = Math.round(minutes / PER_SET);
  const kept: Move[] = [];
  for (const m of tiny ? PUSH.filter((x) => x.load !== "heavy") : PUSH) {
    if (left <= 0) break;
    const sets = Math.min(tiny ? m.sets : Math.max(1, m.sets - 1), left);
    if (sets === 1 && kept.length) break;
    kept.push(sets < m.sets ? { ...m, sets, was: m.sets } : m);
    left -= sets;
  }
  return kept;
}

type Line = { from: "him"; text: string } | { from: "me"; text: string } | { from: "ticket"; minutes: number } | { from: "win"; minutes: number };
type Stage = "talking" | "ticket" | "done" | "rest";

const OPEN: Line = { from: "him", text: "Yo, it's 4:45. **Push day, bro.** Thirty minutes. You in?" };
const PUSHBACK: Record<number, string> = {
  30: "Long day, I hear you. But **I know what you've got in there,** and it's more than you think. You always walk out feeling better. Thirty?",
  20: "I hear you, and I still think you've got twenty, my guy. Shoes on, one set, and I'm right here with you. Twenty?",
  15: "Four in a row, bro. **You** did that, on days that felt just like this one. Don't sell yourself short now. Fifteen.",
};
const OFFER: Record<number, string> = {
  20: "You drive a hard bargain. **Twenty.** I'll trim it so every set counts. Deal?",
  15: "Okay, **fifteen.** I've got you. That's two songs and a snack break. In?",
  10: "**Ten.** Ten good minutes and today's a win, dude. I'll make it easy to start.",
};

export default function BrobotBargainDemo() {
  const [lines, setLines] = useState<Line[]>([OPEN]);
  const [stage, setStage] = useState<Stage>("talking");
  const [offer, setOffer] = useState(30);
  const [pushed, setPushed] = useState(false);
  const [raised, setRaised] = useState(false);
  const [typing, setTyping] = useState(false);
  const later = useLater();

  function answer(mine: string, replies: Line[], after?: () => void) {
    setLines((l) => [...l, { from: "me", text: mine }]);
    setTyping(true);
    later(() => {
      setTyping(false);
      setLines((l) => [...l, ...replies]);
      after?.();
    });
  }

  function balk() {
    if (offer === 10) return answer("I really don't feel like it.", [{ from: "him", text: "I know. And ten's still the number, homie. I've seen you do way more, and I'm with you the whole way." }]);
    if (!pushed) return answer("Ugh, I'm wiped.", [{ from: "him", text: PUSHBACK[offer] }], () => setPushed(true));
    const next = LADDER[LADDER.indexOf(offer) + 1];
    answer(next === 10 ? "Still not feeling it." : "That's too much today.", [{ from: "him", text: OFFER[next] }], () => {
      setOffer(next);
      setPushed(false);
    });
  }

  const commit = (mine: string, minutes: number, text: string) =>
    answer(mine, [{ from: "him", text }, { from: "ticket", minutes }], () => {
      setOffer(minutes);
      setStage("ticket");
    });

  /** The next step back up, offered once. */
  const up = stage === "ticket" && !raised && offer < 30 ? (offer === 5 ? 10 : LADDER[LADDER.indexOf(offer) - 1]) : null;
  function raise(minutes: number) {
    setRaised(true);
    commit(`Okay, let's do ${minutes}.`, minutes, `**THERE it is.** I knew you had ${minutes} in you. New ticket, let's go.`);
  }

  function finish() {
    answer("Done!", [{ from: "him", text: "**CRUSHED.** I knew you had it in you, bro. Tomorrow-you says thanks." }, { from: "win", minutes: offer }], () => setStage("done"));
  }

  function reset() {
    setLines([OPEN]);
    setStage("talking");
    setOffer(30);
    setPushed(false);
    setRaised(false);
  }

  return (
    <Phone
      label="Demo: talk your way through a check-in"
      header={<BrobotHeader streak={stage === "done" ? 5 : 4} status={stage === "done" ? "Proud of you" : "Ready to get after it"} />}
      footer={
        stage === "talking" ? (
          <div role="group" aria-label="Your reply" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <Reply disabled={typing} onClick={() => commit("Okay, I'm in.", offer, offer === 30 ? "**LET'S GO.** The full thirty. Here's your ticket." : `**LET'S GO.** ${offer} it is. And if that first set feels good, I'm asking for ${LADDER[LADDER.indexOf(offer) - 1]}.`)}>I&apos;m in</Reply>
            <Reply disabled={typing} onClick={balk}>{offer === 30 && !pushed ? "Ugh, I'm wiped" : "Not feeling it"}</Reply>
            {offer > 15 && <Reply disabled={typing} onClick={() => commit("Can we do 15?", 15, "Fifteen? **Done.** You showed up with a plan. Start there, and if it feels good, give me twenty.")}>Can we do 15?</Reply>}
            <Reply disabled={typing} onClick={() => commit("I've only got 5 minutes.", 5, "Five minutes on a day like this? **That's a win,** my guy. Go get it. Ten if you catch fire.")}>I only have 5 minutes</Reply>
            <Reply disabled={typing} onClick={() => answer("I'm sick today.", [{ from: "him", text: "Then rest, for real. Rest is part of the grind, my guy. Your streak's safe." }], () => setStage("rest"))}>I&apos;m sick</Reply>
          </div>
        ) : stage === "ticket" ? (
          <div style={{ display: "grid", gap: 8 }}>
            <Big disabled={typing} onClick={finish}>Done!</Big>
            {up && <Reply disabled={typing} onClick={() => raise(up)}>{`Okay, let's do ${up}`}</Reply>}
          </div>
        ) : (
          <Big quiet onClick={reset}>Try another answer</Big>
        )
      }
    >
      <Feed count={lines.length + (typing ? 1 : 0)}>
        <p style={{ textAlign: "center", fontSize: 12, fontWeight: 700, letterSpacing: ".05em", color: C.soft, padding: "6px 0" }}>TODAY 4:45 PM</p>
        {lines.map((l, i) =>
          l.from === "him" ? <Say key={i}>{l.text}</Say> : l.from === "me" ? <Mine key={i}>{l.text}</Mine> : l.from === "ticket" ? <Ticket key={i} minutes={l.minutes} /> : <Win key={i} minutes={l.minutes} />,
        )}
        {typing && <Typing />}
      </Feed>
    </Phone>
  );
}

function Ticket({ minutes }: { minutes: number }) {
  const moves = trim(minutes);
  const hidden = PUSH.length - moves.length;
  return (
    <div className="bbd-in" style={{ flexShrink: 0, border: `1.5px solid ${C.field}`, background: C.chip, borderRadius: 26, padding: "14px 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Pill hot={minutes < 30}>{minutes < 30 ? `${minutes} MIN VERSION` : "TODAY'S ROUTINE"}</Pill>
        <Robot pose="lift" size={50} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 10 }}>
        <h4 style={{ fontSize: 30, lineHeight: 1, ...heavy }}>Push day</h4>
        <p style={{ color: C.accent, fontSize: 32, lineHeight: 0.95, ...heavy }}>{minutes}<span style={{ fontSize: 12, letterSpacing: ".05em", marginLeft: 4 }}>MIN</span></p>
      </div>
      <ol style={{ borderTop: `2px dashed ${C.field}`, margin: 0, padding: 0, listStyle: "none" }}>
        {moves.map((m, i) => (
          <li key={m.name} style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 42, borderBottom: `1px solid ${C.field}`, fontSize: 14, fontWeight: 600 }}>
            <span aria-hidden="true" style={{ width: 24, height: 24, borderRadius: 8, background: C.bubble, color: C.soft, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
            <span style={{ flex: 1 }}>{m.name}</span>
            <span style={{ textAlign: "right" }}>
              <span style={{ display: "block", fontSize: 16, ...heavy }}>{m.sets}×{m.reps}</span>
              {m.was && <span style={{ display: "block", fontSize: 11, color: C.flameText }}>was {m.was}×{m.reps}</span>}
            </span>
          </li>
        ))}
      </ol>
      <p style={{ fontSize: 13, color: C.soft, marginTop: 10 }}>
        {hidden > 0 ? `${hidden} more in the full 30 minutes · ` : ""}
        {minutes < 30 ? "still counts for your streak" : "1 of 4 in your rotation"}
      </p>
    </div>
  );
}

function Win({ minutes }: { minutes: number }) {
  return (
    <div className="bbd-in" style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 14, border: `1.5px solid ${C.flameBorder}`, background: C.flameBg, borderRadius: 24, padding: "14px 16px" }}>
      <Robot pose="cheer" size={64} />
      <div>
        <p style={{ fontSize: 24, lineHeight: 1.1, color: C.flameText, ...heavy }}>5 in a row</p>
        <p style={{ fontSize: 14, marginTop: 3 }}>{minutes} minutes. Same streak as thirty.</p>
      </div>
    </div>
  );
}
