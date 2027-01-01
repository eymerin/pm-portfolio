"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Big, C, heavy, Phone, RobotFace } from "./brobotKit";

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
const PICKS = [1, 2, 0, 1, 0];

export default function BrobotCardDemo() {
  const [day, setDay] = useState(0);
  const [cardNo, setCardNo] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const [back, setBack] = useState(false);

  const card = CARDS[cardNo % CARDS.length];
  const frame = FRAME[card.rarity];
  const list = [LIFTS[day % LIFTS.length], "Take supplements", "In bed by 10:30"];
  const open = done.includes(PICKS[day % PICKS.length]);

  // The card turns over at the top, so go there when it does.
  const screen = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (screen.current) screen.current.scrollTop = 0;
  }, [open, day]);

  function next() {
    if (open) setCardNo(cardNo + 1);
    setBack(!open);
    setDay(day + 1);
    setDone([]);
  }

  return (
    <Phone label="Demo: open today's trading card" footer={<Big quiet onClick={next}>Skip to the next day</Big>}>
      <div ref={screen} tabIndex={0} role="group" aria-label="Phone screen" style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "16px 14px", display: "flex", flexDirection: "column", gap: 14 }}>
        {open ? (
          <article key="front" className="bbd-flip" aria-label={`Fact card: ${card.title}`} style={{ flexShrink: 0, width: "100%", maxWidth: 312, margin: "0 auto", padding: 9, borderRadius: 20, background: frame.edge }}>
            <div style={{ borderRadius: 13, background: "#17161D", overflow: "hidden" }}>
              <h4 style={{ background: frame.plate, padding: "8px 12px 9px", fontSize: 20, lineHeight: 1.12, ...heavy }}>{card.title}</h4>
              <Image src={card.art} alt={card.alt} width={200} height={140} unoptimized style={{ display: "block", width: "100%", height: "auto", borderTop: `2px solid ${frame.rule}`, borderBottom: `2px solid ${frame.rule}` }} />
              <p style={{ display: "flex", justifyContent: "space-between", background: frame.plate, padding: "5px 12px", fontSize: 12, fontWeight: 700 }}>
                <span>{card.kind}</span>
                <span>{card.rarity}</span>
              </p>
              <div style={{ padding: "11px 13px 2px" }}>
                <p style={{ fontSize: 15, lineHeight: 1.42 }}>{card.fact}</p>
                <p style={{ fontSize: 14, lineHeight: 1.4, fontStyle: "italic", color: "#B5B2BC", marginTop: 10, paddingTop: 10, borderTop: `1px solid ${C.field}` }}>{card.bro}</p>
                <a className="bbd-btn" href={card.url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", minHeight: 44, fontSize: 13, fontWeight: 600, color: C.soft, textDecoration: "underline" }}>
                  Source: {card.source}
                </a>
              </div>
            </div>
          </article>
        ) : (
          <div key={`back-${day}`} className="bbd-in" style={{ flexShrink: 0, width: "100%", maxWidth: 312, margin: "0 auto", padding: 9, borderRadius: 20, background: "linear-gradient(155deg, #d3c6ff, #7d66d9 45%, #5f49b8)" }}>
            <div style={{ borderRadius: 13, background: "repeating-linear-gradient(45deg, #ffffff0d 0 2px, transparent 2px 13px), repeating-linear-gradient(-45deg, #ffffff0d 0 2px, transparent 2px 13px), #33255B", padding: "26px 18px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
              <RobotFace pose="think" size={72} />
              <p style={{ fontSize: 22, lineHeight: 1.15, color: "#fff", ...heavy }}>{card.teaser}</p>
            </div>
          </div>
        )}

        <p aria-live="polite" style={{ fontSize: 14, lineHeight: 1.4, color: C.soft, textAlign: "center" }}>
          {open
            ? `${list[PICKS[day % PICKS.length]]} was the one. That's today's card.`
            : done.length
              ? "Not that one. Something else on today's list opens it."
              : back
                ? "Yesterday's card is back. Something on today's list opens it."
                : "Something on today's list opens it. Even Brobot doesn't know which."}
        </p>

        <div style={{ marginTop: "auto" }}>
          <h4 style={{ fontSize: 13, fontWeight: 700, color: C.soft, marginBottom: 8 }}>{DAYS[day % DAYS.length]}</h4>
          <ul style={{ display: "grid", gap: 8, listStyle: "none", padding: 0 }}>
            {list.map((name, i) => {
              const did = done.includes(i);
              return (
                <li key={name}>
                  <button
                    type="button"
                    className="bbd-btn"
                    aria-pressed={did}
                    disabled={did}
                    onClick={() => setDone([...done, i])}
                    style={{ width: "100%", minHeight: 48, display: "flex", alignItems: "center", gap: 12, padding: "8px 14px", borderRadius: 16, border: `1.5px solid ${did ? C.accentBorder : C.field}`, background: did ? C.mine : C.chip, color: did ? C.onMine : C.text, fontSize: 15, fontWeight: 600, textAlign: "left", cursor: did ? "default" : "pointer" }}
                  >
                    <span aria-hidden="true" style={{ width: 24, height: 24, flexShrink: 0, borderRadius: 99, display: "grid", placeItems: "center", border: did ? "none" : `2px solid ${C.soft}`, background: did ? C.accent : "transparent" }}>
                      {did && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.onAccent} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}
                    </span>
                    {name}
                    <span style={{ marginLeft: "auto", fontSize: 13, color: did ? C.onMine : C.accent, fontWeight: 700 }}>{did ? "Done" : "Finish"}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Phone>
  );
}
