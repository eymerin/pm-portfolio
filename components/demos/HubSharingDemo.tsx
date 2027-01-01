"use client";
import { useState } from "react";
import { APPS, AppIcon, Caps, H, HubWindow, Panel, type HubApp } from "./hubKit";

// What each app sends and what it keeps, from the Hub's data map (hub: docs/data-map.md).

type Thing = { id: string; app: HubApp; text: string; sent?: string; kept?: string };
const THINGS: Thing[] = [
  { id: "push", app: "brobot", text: "You finished Push day", sent: "Workout: Push day, done" },
  { id: "chat", app: "brobot", text: "You told Brobot about your day", kept: "Chats never go to the Hub. It hears that a workout happened, never what you said." },
  { id: "chili", app: "freshprep", text: "You ate turkey chili", sent: "Meal: Turkey chili, 420 cal, eaten" },
  { id: "list", app: "freshprep", text: "You wrote a shopping list", kept: "Your shopping list stays in FreshPrep. Today has no use for it." },
  { id: "scales", app: "makeperfect", text: "You practiced guitar scales", sent: "Practice: Guitar scales, 25 min" },
  { id: "note", app: "makeperfect", text: "You noted “slow down at bar 4”", kept: "Practice notes stay in MakePerfect. The session counts without them." },
  { id: "swipe", app: "recipe-swipe", text: "You passed on 12 recipes", kept: "What you swipe on stays in Recipe Swipe." },
  { id: "orzo", app: "recipe-swipe", text: "You sent a recipe to FreshPrep", sent: "Recipe for FreshPrep: Lemon chicken orzo" },
];
const ORDER: HubApp[] = ["brobot", "freshprep", "makeperfect", "recipe-swipe"];

export default function HubSharingDemo() {
  const [picked, setPicked] = useState<{ id: string; off: boolean } | null>(null);
  const [got, setGot] = useState<string[]>([]);
  const [off, setOff] = useState<HubApp[]>([]);
  const last = picked && THINGS.find((t) => t.id === picked.id)!;

  function pick(t: Thing) {
    const stopped = off.includes(t.app);
    setPicked({ id: t.id, off: stopped });
    if (t.sent && !stopped && !got.includes(t.id)) setGot([...got, t.id]);
  }
  const crossed = last && !picked.off && last.sent;

  return (
    <HubWindow label="What crosses over to the Hub" title="Sharing" aside={<span style={{ fontSize: 13, color: H.boxText }}>{got.length} received</span>}
      footer={
        <div>
          <div aria-live="polite" style={{ minHeight: 104 }}>
            <div key={picked ? picked.id + picked.off : "start"} className="hbd-in" style={{ borderRadius: 18, padding: 14, border: `1px solid ${crossed ? H.accent : H.line}`, background: crossed ? H.box : H.raised }}>
              <p style={{ fontSize: 15, fontWeight: 700 }}>{!last ? "Tap something you did today." : picked.off ? `${APPS[last.app].name} isn't sharing.` : crossed ? "The Hub gets one line." : "This stays where it is."}</p>
              <p style={{ fontSize: 14, color: crossed ? H.boxText : H.muted, lineHeight: 1.45, marginTop: 3 }}>
                {!last ? "See what the Hub receives, and what never leaves the app." : picked.off ? "Nothing new crosses over until you turn it back on. The app itself works as usual." : last.sent ?? last.kept}
              </p>
            </div>
          </div>
          <div style={{ height: 12 }} />
          <Caps>In the Hub</Caps>
          <ul aria-label="Received by the Hub" style={{ marginTop: 6, minHeight: 84 }}>
            {got.length === 0 && <li style={{ fontSize: 14, color: H.muted }}>Nothing yet.</li>}
            {got.map((id) => <li key={id} className="hbd-in" style={{ fontSize: 14, lineHeight: 1.5 }}>{THINGS.find((t) => t.id === id)!.sent}</li>)}
          </ul>
        </div>
      }
    >
      <div style={{ display: "grid", gap: 10 }}>
        {ORDER.map((app) => {
          const stopped = off.includes(app);
          return (
            <Panel key={app} style={{ padding: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <AppIcon app={app} size={28} />
                <span style={{ flex: 1, fontSize: 15, fontWeight: 600 }}>{APPS[app].name}</span>
                <button type="button" role="switch" aria-checked={!stopped} aria-label={`${APPS[app].name} shares with the Hub`} className="hbd-btn" onClick={() => setOff(stopped ? off.filter((a) => a !== app) : [...off, app])}
                  style={{ display: "flex", alignItems: "center", gap: 8, minHeight: 32, fontSize: 13, color: H.muted }}>
                  {stopped ? "Off" : "Sharing"}
                  <span aria-hidden="true" className="hbd-move" style={{ width: 40, height: 24, borderRadius: 12, padding: 3, display: "flex", justifyContent: stopped ? "flex-start" : "flex-end", background: stopped ? H.line : H.accent }}>
                    <span style={{ width: 18, height: 18, borderRadius: 9, background: stopped ? H.muted : H.ink }} />
                  </span>
                </button>
              </div>
              <div style={{ display: "grid", gap: 6 }}>
                {THINGS.filter((t) => t.app === app).map((t) => (
                  <button key={t.id} type="button" className="hbd-btn" aria-pressed={picked?.id === t.id} onClick={() => pick(t)}
                    style={{ minHeight: 40, textAlign: "left", padding: "8px 12px", borderRadius: 12, fontSize: 14, color: H.text, background: H.raised, border: `1px solid ${picked?.id === t.id ? H.accent : H.line}` }}>
                    {t.text}
                  </button>
                ))}
              </div>
            </Panel>
          );
        })}
      </div>
    </HubWindow>
  );
}
