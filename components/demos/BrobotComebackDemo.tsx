"use client";
import { useState } from "react";
import { ChatHeader, Composer, Feed, Outside, Phone, RoutineTicket, ROUTINES, Starter, Starters, useLater, type Line } from "./brobotKit";

// How he treats missed days (brobot: stageFor in src/lib/trends.ts and the check-in lines in notifications.ts):
// two misses in a row changes his tone, four changes it again, and once you answer he stops counting.
// The total of finished workouts never goes down.

const WINS = 23;
const START = 16 * 60 + 45;
const CASES = [
  { missed: 0, label: "None", streak: 4, hello: "Yo, it's 4:45. **Leg day today, bro.** Home or gym?" },
  { missed: 2, label: "2 in a row", streak: 0, hello: "2 days off, dude, no guilt. What matters is the next one. Every day is a new shot. **Leg day today,** let's go." },
  { missed: 5, label: "5 in a row", streak: 0, hello: "Hey dude, 5 days. Don't beat yourself up. Your wins never reset, so let's add one. New week, clean slate. **Leg day today?**" },
];
const hello = (i: number): Line[] => [{ from: "him", at: START, text: CASES[i].hello }];

export default function BrobotComebackDemo() {
  const [pick, setPick] = useState(2);
  const [lines, setLines] = useState<Line[]>(hello(2));
  const [step, setStep] = useState<"hello" | "back" | "done">("hello");
  const [minutes, setMinutes] = useState(30);
  const [typing, setTyping] = useState(false);
  const later = useLater();
  const c = CASES[pick];
  const streak = c.streak + (step === "done" ? 1 : 0);

  function choose(i: number) {
    later(() => {}, 0);
    setPick(i);
    setLines(hello(i));
    setStep("hello");
    setMinutes(30);
    setTyping(false);
  }

  function say(mine: string, text: string, mins: number) {
    setLines((l) => [...l, { from: "me", text: mine }]);
    setTyping(true);
    later(() => {
      setTyping(false);
      setLines((l) => [...l, { from: "him", at: START + l.filter((x) => x.from === "me").length, text }, { from: "card", id: `${mins}` }]);
      setMinutes(mins);
      setStep("back");
    });
  }

  const here = (mine: string) => say(mine, c.missed > 2 ? `**THERE you are.** ${WINS} workouts in the bank and room for one more. Legs, thirty minutes.` : "**LET'S GO.** Legs, thirty minutes. Here's your ticket.", 30);
  const ten = (mine: string) => say(mine, "**Ten it is.** Ten minutes still goes on the board, my guy.", 10);

  function finish(mine = "Done!") {
    setStep("done");
    setLines((l) => [...l, { from: "me", text: mine }, { from: "sticker", ...(c.missed ? { pose: "wave" as const, words: "YOU'RE BACK!" } : { pose: "streak" as const, words: "5 IN A ROW" }) }, { from: "streak", count: c.streak + 1 }]);
    setTyping(true);
    later(() => {
      setTyping(false);
      setLines((l) => [...l, { from: "him", at: START + 2 + minutes, text: `That's **${WINS + 1} in the bank,** bro. ${minutes === 30 ? "The full thirty, too." : "Ten minutes, and it's on the board."} Same time tomorrow.` }]);
    }, 1100);
  }

  function send(text: string) {
    const t = text.toLowerCase();
    if (step === "hello") return here(text);
    if (/\b(done|did|finished|crushed)\b/.test(t)) return finish(text);
    ten(text);
  }

  const lastTicket = lines.findLastIndex((l) => l.from === "card");

  return (
    <Phone
      label="Demo: come back after missed days"
      before={
        <>
          <p id="bbd-missed" className="mb-2 text-sm font-semibold text-site-ink">Workouts missed before today</p>
          <div role="group" aria-labelledby="bbd-missed" className="flex gap-2">
            {CASES.map((x, i) => <Outside key={x.label} pressed={pick === i} onClick={() => choose(i)}>{x.label}</Outside>)}
          </div>
        </>
      }
    >
      <ChatHeader streak={streak} typing={typing} celebrating={step === "done" && !typing} />
      <Feed
        key={pick}
        start={START}
        lines={lines}
        typing={typing}
        card={(id, i) => <RoutineTicket routine={ROUTINES[2]} minutes={Number(id)} spot="3 of 4 in your rotation" state={i !== lastTicket ? "closed" : step === "done" ? "done" : "open"} onDone={() => !typing && finish()} />}
      >
        {step === "hello" && <Starters><Starter onClick={() => here("Hey. I'm here.")}>Hey. I&apos;m here.</Starter></Starters>}
        {step === "back" && minutes === 30 && <Starters><Starter onClick={() => ten("I've only got ten in me.")}>I&apos;ve only got ten in me</Starter></Starters>}
      </Feed>
      <Composer onSend={step === "done" ? undefined : send} busy={typing} />
    </Phone>
  );
}
