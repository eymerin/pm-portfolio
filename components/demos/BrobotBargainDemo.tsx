"use client";
import { useState } from "react";
import { ChatHeader, Composer, Feed, Outside, Phone, RoutineTicket, ROUTINES, Starter, Starters, useLater, type Line } from "./brobotKit";

// Follows the app's own rules (brobot: src/lib/effort.ts and trimExercises in routines.ts): a complaint gets one
// real push, then drops one step; asking for a length gets a yes straight away; ten minutes is his lowest offer.
// Once you're in on a shorter one, he tries once to win the next step back up.
// The replies are written for this demo. The app's come from Claude.

const LADDER = [30, 20, 15, 10];
const START = 16 * 60 + 45;
const OPEN: Line = { from: "him", at: START, text: "Yo, it's 4:45. **Push day, bro.** Thirty minutes. You in?" };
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

type Stage = "talking" | "ticket" | "done" | "rest";

export default function BrobotBargainDemo() {
  const [lines, setLines] = useState<Line[]>([OPEN]);
  const [stage, setStage] = useState<Stage>("talking");
  const [offer, setOffer] = useState(30);
  const [pushed, setPushed] = useState(false);
  const [raised, setRaised] = useState(false);
  const [typing, setTyping] = useState(false);
  const later = useLater();

  function answer(mine: string, text: string, cards: Line[] = [], after?: () => void) {
    const at = START + lines.filter((l) => l.from === "me").length + 1;
    setLines((l) => [...l, { from: "me", text: mine }]);
    setTyping(true);
    later(() => {
      setTyping(false);
      setLines((l) => [...l, { from: "him", text, at }, ...cards]);
      after?.();
    });
  }

  function balk(mine?: string) {
    if (offer === 10) return answer(mine ?? "I really don't feel like it.", "I know. And ten's still the number, homie. I've seen you do way more, and I'm with you the whole way.");
    if (!pushed) return answer(mine ?? "Ugh, I'm wiped.", PUSHBACK[offer], [], () => setPushed(true));
    const next = LADDER[LADDER.indexOf(offer) + 1];
    answer(mine ?? (next === 10 ? "Still not feeling it." : "That's too much today."), OFFER[next], [], () => {
      setOffer(next);
      setPushed(false);
    });
  }

  const commit = (mine: string, minutes: number, text: string) =>
    answer(mine, text, [{ from: "card", id: `${minutes}` }], () => {
      setOffer(minutes);
      setStage("ticket");
    });
  const inFor = (mine: string) =>
    commit(mine, offer, offer === 30 ? "**LET'S GO.** The full thirty. Here's your ticket." : `**LET'S GO.** ${offer} it is. And if that first set feels good, I'm asking for ${LADDER[LADDER.indexOf(offer) - 1]}.`);
  const ask = (mine: string, minutes: number) =>
    minutes === 5
      ? commit(mine, 5, "Five minutes on a day like this? **That's a win,** my guy. Go get it. Ten if you catch fire.")
      : minutes === 30
        ? commit(mine, 30, "**LET'S GO.** The full thirty. Here's your ticket.")
        : commit(mine, minutes, `${minutes}? **Done.** You showed up with a plan. Start there, and if it feels good, give me ${LADDER[LADDER.indexOf(minutes) - 1]}.`);
  const rest = (mine: string) => answer(mine, "Then rest, for real. Rest is part of the grind, my guy. Your streak's safe.", [{ from: "sticker", pose: "sleepy", words: "REST UP" }], () => setStage("rest"));

  /** The next step back up, offered once. */
  const up = stage === "ticket" && !raised && offer < 30 ? (offer === 5 ? 10 : LADDER[LADDER.indexOf(offer) - 1]) : null;
  function raise(mine: string, minutes: number) {
    setRaised(true);
    commit(mine, minutes, `**THERE it is.** I knew you had ${minutes} in you. New ticket, let's go.`);
  }

  function finish(mine = "Done!") {
    setStage("done");
    setLines((l) => [...l, { from: "me", text: mine }, { from: "sticker", pose: "streak", words: "5 IN A ROW" }, { from: "streak", count: 5 }]);
    setTyping(true);
    later(() => {
      setTyping(false);
      setLines((l) => [...l, { from: "him", at: START + 2 + offer, text: "**CRUSHED.** I knew you had it in you, bro. Tomorrow-you says thanks." }]);
    }, 1100);
  }

  /** Typed answers get the same rules as the buttons. */
  function send(text: string) {
    const t = text.toLowerCase().replace(/’/g, "'");
    const number = [["30", "thirty", "full"], ["20", "twenty"], ["15", "fifteen"], ["10", "ten"], ["5", "five"]].find((w) => w.some((x) => new RegExp(`\\b${x}\\b`).test(t)))?.[0];
    if (/\b(sick|ill|flu|fever|hurt|injur\w*|throwing up)\b/.test(t)) return rest(text);
    if (stage === "ticket") {
      if (number && Number(number) !== offer) return Number(number) > offer ? raise(text, Number(number)) : ask(text, Number(number));
      if (/\b(done|did|finished|crushed)\b/.test(t)) return finish(text);
      return answer(text, "I'm right here, bro. Hit **Done!** on your ticket when you finish.");
    }
    if (number) return ask(text, Number(number));
    if (/\b(no|nah|nope|not|don't|dont|can't|cant|won't|tired|wiped|exhausted|busy|later|skip|ugh|tomorrow|lazy|less|too much)\b/.test(t)) return balk(text);
    if (/\b(yes|yeah|yep|yup|ok|okay|sure|in|fine|deal|go|let's)\b/.test(t)) return inFor(text);
    answer(text, `I hear you, bro. So are you in for ${offer}?`);
  }

  function reset() {
    later(() => {}, 0);
    setTyping(false);
    setLines([OPEN]);
    setStage("talking");
    setOffer(30);
    setPushed(false);
    setRaised(false);
  }

  const over = stage === "done" || stage === "rest";
  const lastTicket = lines.findLastIndex((l) => l.from === "card");

  return (
    <Phone label="Demo: talk your way through a check-in" after={lines.length > 1 && <div className="flex"><Outside onClick={reset}>Start over</Outside></div>}>
      <ChatHeader streak={stage === "done" ? 5 : 4} typing={typing} celebrating={stage === "done" && !typing} />
      <Feed
        start={START}
        lines={lines}
        typing={typing}
        card={(id, i) => (
          <RoutineTicket routine={ROUTINES[0]} minutes={Number(id)} spot="1 of 4 in your rotation" state={i !== lastTicket ? "closed" : stage === "done" ? "done" : "open"} onDone={() => !typing && finish()} />
        )}
      >
        {stage === "talking" && (
          <Starters>
            <Starter onClick={() => inFor("Okay, I'm in.")}>I&apos;m in</Starter>
            <Starter onClick={() => balk()}>{offer === 30 && !pushed ? "Ugh, I'm wiped" : "Not feeling it"}</Starter>
            {offer > 15 && <Starter onClick={() => ask("Can we do 15?", 15)}>Can we do 15?</Starter>}
            <Starter onClick={() => ask("I've only got 5 minutes.", 5)}>I only have 5 minutes</Starter>
            <Starter onClick={() => rest("I'm sick today.")}>I&apos;m sick</Starter>
          </Starters>
        )}
        {up && <Starters><Starter onClick={() => raise(`Okay, let's do ${up}.`, up)}>Okay, let&apos;s do {up}</Starter></Starters>}
      </Feed>
      <Composer onSend={over ? undefined : send} busy={typing} />
    </Phone>
  );
}
