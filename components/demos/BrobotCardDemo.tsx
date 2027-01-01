"use client";
import Image from "next/image";
import { useState } from "react";
import { ChatHeader, Composer, display, Feed, Outside, Phone, ReminderTicket, RoutineTicket, ROUTINES, useLater, type Line } from "./brobotKit";
import { RobotFace } from "./brobotRobot";

// The app's rules (brobot: src/lib/cards/plan.ts): one card a day, opened by one secretly picked thing from that
// day's list. Finishing everything always opens it, and a missed card comes back the next day. The picks are
// scripted here. The cards, their frames and their pictures are the app's own.

type Rarity = "Rare" | "Shiny" | "Legendary";
const FRAME: Record<Rarity, { edge: string; plate: string; rule: string }> = {
  Rare: { edge: "linear-gradient(155deg, #d3c6ff, #7d66d9 42%, #a58df5 70%, #5f49b8)", plate: "#33255B", rule: "#8F78EA" },
  Shiny: { edge: "linear-gradient(125deg, #ff9bd2, #ffd98a 18%, #a6f5b8 36%, #7fdcff 54%, #b6a0ff 72%, #ff9bd2 92%)", plate: "#203A52", rule: "#8FD9F5" },
  Legendary: { edge: "linear-gradient(150deg, #fff0b8, #e9a92a 30%, #ffdf80 52%, #b87410 76%, #ffd166)", plate: "#4A3510", rule: "#E9A92A" },
};

const CARDS: { rarity: Rarity; kind: string; art: string; alt: string; teaser: string; title: string; fact: string; bro: string; source: string; url: string }[] = [
  {
    rarity: "Shiny",
    kind: "Animals",
    art: "/work/brobot-card-frog.svg",
    alt: "Brobot in a frog hat with his arm around a big green frog, both frozen in a block of ice",
    teaser: "This animal's heart stops all winter. Then spring hits.",
    title: "The Ultimate Rest Day",
    fact: "Wood frogs in Alaska freeze through the winter with no heartbeat and no breathing. In spring they thaw, the heart restarts, and they hop off.",
    bro: "And I thought I was slow to boot up in the morning.",
    source: "nps.gov",
    url: "https://www.nps.gov/gaar/learn/nature/wood-frog-page-2.htm",
  },
  {
    rarity: "Rare",
    kind: "Animals",
    art: "/work/brobot-card-swift.svg",
    alt: "Brobot in a pilot's cap and goggles, arms up, riding a dark bird through the clouds",
    teaser: "How long can a bird fly without landing once? Guess high.",
    title: "Cardio Final Boss",
    fact: "Researchers in Sweden tracked common swifts and found that some stayed in the air for ten months without landing once.",
    bro: "I have so many questions for this bird, my guy.",
    source: "nature.com",
    url: "https://www.nature.com/news/record-breaking-common-swifts-fly-for-10-months-without-landing-1.20873",
  },
  {
    rarity: "Legendary",
    kind: "Strength",
    art: "/work/brobot-card-marathon.svg",
    alt: "Brobot asleep in bed on a running track, holding up a stopwatch",
    teaser: "The slowest Olympic marathon ever took a little over 54 what?",
    title: "Never Too Late To Finish",
    fact: "Overheated in the 1912 Olympic marathon, Japan's Shizo Kanakuri stopped at a house for water and fell asleep. He came back to finish in 1967. Time: 54 years, 8 months and 6 days.",
    bro: "And you thought your rest day ran long.",
    source: "olympedia.org",
    url: "https://www.olympedia.org/athletes/72486",
  },
];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const LIFTS = ["Push day", "Pull day", "Leg day"];
/** Which of the day's three opens its card. */
const PICKS = [1, 2, 0, 1, 0];
const START = 16 * 60 + 45;
const REMINDERS = [
  { id: "supps", name: "Supplements", task: "Take your supplements", at: 20 * 60, text: "Supplements time, my guy. Two seconds and you're golden." },
  { id: "bed", name: "Bedtime", task: "Get to bed", at: 22 * 60 + 30, text: "It's 10:30, legend. Phone down, lights out. Muscles grow while you sleep." },
];
const morning = (day: number): Line[] => [{ from: "him", at: START, text: `Yo, it's 4:45. ${LIFTS[day % 3]} today, bro. You in?` }, { from: "card", id: "fact" }];

export default function BrobotCardDemo() {
  const [day, setDay] = useState(0);
  const [cardNo, setCardNo] = useState(0);
  const [lines, setLines] = useState<Line[]>(morning(0));
  /** How many of the day's three are done. They come in order. */
  const [done, setDone] = useState(0);
  const [going, setGoing] = useState(false);
  const [back, setBack] = useState(false);
  const [typing, setTyping] = useState(false);
  const later = useLater();

  const card = CARDS[cardNo % CARDS.length];
  const opener = PICKS[day % PICKS.length];
  const open = done > opener;
  const lift = LIFTS[day % 3];
  const names = [lift, REMINDERS[0].name, REMINDERS[1].name];
  const streak = 4 + day + (done ? 1 : 0);

  function start() {
    setGoing(true);
    setLines((l) => [...l, { from: "me", text: `I'm doing ${lift} today.` }]);
    setTyping(true);
    later(() => {
      setTyping(false);
      setLines((l) => [...l, { from: "him", at: START + 1, text: "**LET'S GO.** Here's your ticket." }, { from: "card", id: "ticket" }]);
    });
  }

  function finish(which: number) {
    setDone(which + 1);
    if (which === 0) setLines((l) => [...l, { from: "me", text: "Done!" }, { from: "streak", count: 5 + day }]);
    if (which === opener || which === 2) return;
    const next = REMINDERS[which];
    later(() => setLines((l) => [...l, { from: "him", at: next.at, text: next.text }, { from: "card", id: next.id }]), 1600);
  }

  function nextDay() {
    later(() => {}, 0);
    if (open) setCardNo(cardNo + 1);
    setBack(!open);
    setDay(day + 1);
    setLines(morning(day + 1));
    setDone(0);
    setGoing(false);
    setTyping(false);
  }

  return (
    <Phone
      label="Demo: open today's trading card"
      after={
        <div className="flex items-center gap-3">
          <p aria-live="polite" className="flex-1 text-sm leading-snug text-site-secondary">
            <strong className="text-site-ink">{DAYS[day % DAYS.length]}.</strong> {open ? `${names[opener]} was the one.` : back ? "Yesterday's card is back." : "Which task opens it?"}
          </p>
          <Outside onClick={nextDay}>{open ? "Next day" : "Skip to the next day"}</Outside>
        </div>
      }
    >
      <ChatHeader streak={streak} typing={typing} />
      <Feed
        key={day}
        start={START}
        lines={lines}
        typing={typing}
        show={open ? "fact" : undefined}
        card={(id) => {
          if (id === "ticket") return <RoutineTicket routine={ROUTINES[day % 3]} spot={`${(day % 3) + 1} of 4 in your rotation`} state={done ? "done" : "open"} onDone={() => finish(0)} />;
          const n = REMINDERS.findIndex((r) => r.id === id);
          if (n >= 0) return <ReminderTicket {...REMINDERS[n]} doneAt={done > n + 1 ? REMINDERS[n].at + 3 : undefined} onDone={() => finish(n + 1)} />;
          return open ? (
            <FaceUp card={card} />
          ) : (
            <section aria-label="Sealed fact card" className="bbd-in mx-auto w-full max-w-[324px]">
              <div className="rounded-[20px] p-[9px]" style={{ background: "linear-gradient(155deg, #d3c6ff, #7d66d9 45%, #5f49b8)" }}>
                <div className="rounded-[13px] px-[18px] pb-[18px] pt-5 text-center" style={{ background: "repeating-linear-gradient(45deg, #ffffff0d 0 2px, transparent 2px 13px), repeating-linear-gradient(-45deg, #ffffff0d 0 2px, transparent 2px 13px), #33255B" }}>
                  <div className="flex justify-center"><RobotFace pose="think" size={64} label="" /></div>
                  <h4 className={`mt-3 text-[22px] leading-[1.15] tracking-[-.3px] text-white ${display}`}>{card.teaser}</h4>
                </div>
              </div>
              <p className="mt-2.5 text-center text-[15px] leading-snug text-bro-soft">
                {done > 0 && "Not that one. "}Something on today&apos;s list opens it. Try <strong className="font-bold text-bro-text">{names[done]}</strong>.
              </p>
              <button type="button" disabled={typing && !done} onClick={() => (done || going ? finish(done) : start())} className={`mt-3 min-h-14 w-full rounded-[18px] bg-bro-accent px-4 text-[20px] text-bro-on-accent disabled:opacity-60 ${display}`}>
                {done || going ? "Done" : "I'm in"}
              </button>
            </section>
          );
        }}
      />
      <Composer />
    </Phone>
  );
}

function FaceUp({ card }: { card: (typeof CARDS)[number] }) {
  const frame = FRAME[card.rarity];
  return (
    <section aria-label={`Fact card: ${card.title}`} className="bbd-flip mx-auto w-full max-w-[324px] overflow-hidden rounded-[20px] p-[9px]" style={{ background: frame.edge }}>
      <div className="overflow-hidden rounded-[13px] bg-[#17161D] text-[#F4F2FB]">
        <h4 className={`px-3 pb-[9px] pt-2 text-[20px] leading-[1.12] tracking-[-.3px] ${display}`} style={{ background: frame.plate, textWrap: "balance" }}>{card.title}</h4>
        <Image src={card.art} alt={card.alt} width={200} height={140} unoptimized className="block h-auto w-full" style={{ borderBlock: `2px solid ${frame.rule}` }} />
        <p className="flex justify-between gap-2 px-3 py-[5px] text-xs font-bold tracking-[.5px]" style={{ background: frame.plate }}><span>{card.kind}</span><span>{card.rarity}</span></p>
        <div className="px-[13px] pb-1 pt-[11px]">
          <p className="text-[15px] leading-[1.42]">{card.fact}</p>
          <p className="mt-2.5 border-t border-bro-field pt-2.5 text-[14px] italic leading-[1.4] text-bro-secondary">{card.bro}</p>
          <a href={card.url} target="_blank" rel="noopener noreferrer" aria-label={`Source: ${card.source}`} className="inline-flex min-h-12 items-center text-[13px] font-semibold text-bro-soft underline underline-offset-2">Source</a>
        </div>
      </div>
    </section>
  );
}
