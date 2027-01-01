"use client";
import { useState } from "react";
import { Big, C, heavy, Phone, Pill, Robot } from "./brobotKit";

// The odds are the app's own numbers (brobot: src/lib/cards/draw.ts): 40% how regular you've been,
// 60% how few nudges it took. The cards are three of the app's real ones, in a fixed order here.

const LOW = { Common: 62, Rare: 26, Shiny: 9, Legendary: 3 };
const BEST = { Common: 38, Rare: 34, Shiny: 19, Legendary: 9 };
type Rarity = keyof typeof LOW;
const RARITIES = Object.keys(LOW) as Rarity[];
const PROMPT = [1, 0.6, 0.3, 0.1];

const COLORS: Record<Rarity, string> = { Common: "#7D788C", Rare: C.accent, Shiny: C.flameText, Legendary: C.flame };

const CARDS: { rarity: Rarity; kind: string; teaser: string; title: string; fact: string; bro: string; source: string; url: string }[] = [
  {
    rarity: "Shiny",
    kind: "Animals",
    teaser: "This animal's heart stops all winter. Then spring hits.",
    title: "The Ultimate Rest Day",
    fact: "Wood frogs in Alaska freeze through the winter with no heartbeat and no breathing. In spring they thaw, the heart restarts, and they hop off.",
    bro: "Its heart STOPS and then it just hops away?! I need to sit down, bro.",
    source: "nps.gov",
    url: "https://www.nps.gov/gaar/learn/nature/wood-frog-page-2.htm",
  },
  {
    rarity: "Rare",
    kind: "Animals",
    teaser: "How long can a bird fly without landing once? Guess high.",
    title: "Cardio Final Boss",
    fact: "Researchers in Sweden tracked common swifts and found that some stayed in the air for ten months without landing once.",
    bro: "TEN MONTHS! I have so many questions for this bird, my guy.",
    source: "nature.com",
    url: "https://www.nature.com/news/record-breaking-common-swifts-fly-for-10-months-without-landing-1.20873",
  },
  {
    rarity: "Legendary",
    kind: "Strength",
    teaser: "The slowest Olympic marathon ever took a little over 54 what?",
    title: "Never Too Late To Finish",
    fact: "Overheated in the 1912 Olympic marathon, Japan's Shizo Kanakuri stopped at a house for water and fell asleep. He came back to finish in 1967. Time: 54 years, 8 months and 6 days.",
    bro: "He FINISHED! 54 YEARS later! That's the greatest comeback in sports, my guy.",
    source: "olympedia.org",
    url: "https://www.olympedia.org/athletes/72486",
  },
];
const WORKOUTS = ["Push day", "Pull day", "Leg day"];
const TEXTS = [
  { at: "4:45", line: "" },
  { at: "5:10", line: "We still doing this, dude?" },
  { at: "5:35", line: "Hello? Your workout's still sitting here, my guy." },
];

export default function BrobotCardDemo() {
  const [day, setDay] = useState(0);
  const [nudges, setNudges] = useState(0);
  const [open, setOpen] = useState(false);
  const [regular, setRegular] = useState(true);

  const card = CARDS[day];
  const workout = WORKOUTS[day];
  const chance = 0.4 * (regular ? 1 : 0.1) + 0.6 * PROMPT[nudges];
  const odds = RARITIES.map((r) => ({ r, pct: LOW[r] + (BEST[r] - LOW[r]) * chance }));

  function next() {
    setDay((day + 1) % CARDS.length);
    setNudges(0);
    setOpen(false);
  }

  return (
    <Phone
      label="Demo: unlock a fact card"
      footer={
        open ? (
          <Big quiet onClick={next}>Skip to the next day</Big>
        ) : (
          <div style={{ display: "grid", gap: 8 }}>
            <Big onClick={() => setOpen(true)}>Finish {workout}</Big>
            <Big quiet disabled={nudges === 2} onClick={() => setNudges(nudges + 1)}>{nudges === 2 ? "That's the last follow-up" : "Ignore it"}</Big>
          </div>
        )
      }
    >
      <div tabIndex={0} role="group" aria-label="Phone screen" style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "18px 14px", display: "flex", flexDirection: "column", gap: 12 }}>
        {open ? (
          <article
            className="bbd-flip"
            aria-label={`Fact card: ${card.title}`}
            style={{ border: `1.5px solid ${card.rarity === "Rare" ? C.accentBorder : C.flameBorder}`, background: C.chip, borderRadius: 26, padding: "14px 18px", boxShadow: card.rarity === "Rare" ? "none" : `0 0 26px -6px ${C.flame}` }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13, fontWeight: 600, color: C.soft }}>
                <Pill hot={card.rarity === "Legendary"}>{card.rarity.toUpperCase()}</Pill> {card.kind}
              </span>
              <Robot pose="cheer" size={54} />
            </div>
            <h4 style={{ fontSize: 26, lineHeight: 1.08, marginTop: 4, ...heavy }}>{card.title}</h4>
            <p style={{ fontSize: 15, lineHeight: 1.45, marginTop: 10 }}>{card.fact}</p>
            <p style={{ fontSize: 14, lineHeight: 1.4, marginTop: 12, background: C.bubble, borderRadius: "16px 16px 16px 5px", padding: "10px 14px" }}>{card.bro}</p>
            <a className="bbd-btn" href={card.url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", minHeight: 44, fontSize: 13, fontWeight: 600, color: C.soft, textDecoration: "underline" }}>
              Source: {card.source}
            </a>
          </article>
        ) : (
          <>
            <div style={{ textAlign: "center", padding: "6px 0 10px" }}>
              <p style={{ fontSize: 54, lineHeight: 1, ...heavy }}>{TEXTS[nudges].at}</p>
              <p style={{ fontSize: 14, color: C.soft, marginTop: 6 }}>{["Monday", "Tuesday", "Wednesday"][day]}</p>
            </div>
            <div aria-live="polite" key={`${day}-${nudges}`} className="bbd-in" style={{ display: "flex", gap: 12, background: C.bubble, borderRadius: 22, padding: 14 }}>
              <Robot pose="think" size={44} />
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: 13, color: C.soft }}><strong style={{ color: C.text }}>Brobot</strong> · now</p>
                <p style={{ fontSize: 15, lineHeight: 1.42, marginTop: 2 }}>
                  {nudges === 0 ? `${card.teaser} Finish ${workout} to unlock it.` : `${TEXTS[nudges].line} Still locked: ${card.teaser}`}
                </p>
              </div>
            </div>
            <p style={{ fontSize: 13, color: C.soft, textAlign: "center" }}>{nudges === 0 ? "A new card for today's workout." : "Same workout, same card. Ignoring him never earns a new one."}</p>
          </>
        )}

        <div style={{ marginTop: "auto", border: `1px dashed ${C.accentBorder}`, borderRadius: 18, padding: 14 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: C.accent }}>Behind the scenes: the app never shows this</p>
          <div role="group" aria-label="How often you've shown up lately" style={{ display: "flex", gap: 8, margin: "10px 0" }}>
            {[true, false].map((v) => (
              <button
                key={String(v)}
                type="button"
                className="bbd-btn"
                aria-pressed={regular === v}
                onClick={() => setRegular(v)}
                style={{ flex: 1, minHeight: 40, borderRadius: 12, fontSize: 13, fontWeight: 700, cursor: "pointer", border: `1.5px solid ${regular === v ? C.accent : C.field}`, background: regular === v ? C.mine : "transparent", color: regular === v ? C.onMine : C.soft }}
              >
                {v ? "Shows up most days" : "Barely around lately"}
              </button>
            ))}
          </div>
          <div aria-hidden="true" style={{ display: "flex", height: 12, borderRadius: 99, overflow: "hidden", gap: 2 }}>
            {odds.map((o) => (
              <span key={o.r} style={{ width: `${o.pct}%`, background: COLORS[o.r], transition: "width .4s" }} />
            ))}
          </div>
          <ul style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 12px", marginTop: 10, fontSize: 13, listStyle: "none", padding: 0 }}>
            {odds.map((o) => (
              <li key={o.r} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <span aria-hidden="true" style={{ width: 9, height: 9, borderRadius: 3, background: COLORS[o.r] }} />
                {o.r} <strong style={{ marginLeft: "auto" }}>{Math.round(o.pct)}%</strong>
              </li>
            ))}
          </ul>
          <p style={{ fontSize: 12, color: C.soft, marginTop: 10 }}>Odds of the next card, if recent workouts took {nudges === 0 ? "no nudges" : nudges === 1 ? "one nudge" : "two nudges"}.</p>
        </div>
      </div>
    </Phone>
  );
}
