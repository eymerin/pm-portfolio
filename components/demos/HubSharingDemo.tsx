"use client";
import { useEffect, useRef, useState } from "react";
import { AppIcon, Button, Card, goTo, Header, muted, NAMES, Opening, Outside, OutsideLabel, Page, Phone, ruled, small, Tabs, type HubApp } from "./hubKit";

// The app's Your apps page (hub: screens/Apps.tsx and lib/apps.ts). What each app sends and what it keeps comes from
// the Hub's data map (hub: docs/data-map.md).

type Thing = { id: string; app: HubApp; text: string; sent?: string; kept?: string };
const THINGS: Thing[] = [
  { id: "push", app: "brobot", text: "Finish Push day", sent: "Workout: Push day, done" },
  { id: "chat", app: "brobot", text: "Tell Brobot about your day", kept: "Chats never go to the Hub. It hears that a workout happened, never what you said." },
  { id: "chili", app: "freshprep", text: "Eat turkey chili", sent: "Meal: Turkey chili, 420 cal, eaten" },
  { id: "list", app: "freshprep", text: "Write a shopping list", kept: "Your shopping list stays in FreshPrep. Today has no use for it." },
  { id: "scales", app: "makeperfect", text: "Practice guitar scales", sent: "Practice: Guitar scales, 25 min" },
  { id: "note", app: "makeperfect", text: "Note “slow down at bar 4”", kept: "Practice notes stay in MakePerfect. The session counts without them." },
  { id: "orzo", app: "recipe-swipe", text: "Send a recipe to FreshPrep", sent: "Recipe for FreshPrep: Lemon chicken orzo" },
  { id: "swipe", app: "recipe-swipe", text: "Pass on 12 recipes", kept: "What you swipe on stays in Recipe Swipe." },
];
const APPS: { id: HubApp; tracks: string; heard: string }[] = [
  { id: "brobot", tracks: "Workouts, skip reasons, check-in times, reminders, and its guesses at your mood and energy from your chats", heard: "10 min ago" },
  { id: "freshprep", tracks: "Meals prepped, planned, eaten and expired, nutrition and goals", heard: "35 min ago" },
  { id: "makeperfect", tracks: "Practice sessions, practice days, ranks and milestones", heard: "2 h ago" },
  { id: "recipe-swipe", tracks: "Recipes sent to FreshPrep", heard: "yesterday" },
];

export default function HubSharingDemo() {
  const [picked, setPicked] = useState<{ id: string; off: boolean } | null>(null);
  const [got, setGot] = useState<string[]>([]);
  const [off, setOff] = useState<HubApp[]>([]);
  const [opened, setOpened] = useState<HubApp | null>(null);
  const [onWay, setOnWay] = useState(false);
  const first = useRef<HTMLButtonElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const last = picked && THINGS.find((t) => t.id === picked.id)!;

  useEffect(() => {
    if (opened) goTo(first.current);
  }, [opened]);
  function pick(t: Thing) {
    const stopped = off.includes(t.app);
    setPicked({ id: t.id, off: stopped });
    if (!t.sent || stopped) return;
    if (!got.includes(t.id)) setGot([...got, t.id]);
    if (t.id === "orzo") setOnWay(true);
  }
  function open(app: HubApp) {
    setOpened(app);
    setPicked(null);
    if (app === "freshprep" && !off.includes(app)) setOnWay(false); // it picks up what was waiting
  }
  function back() {
    const app = opened;
    setOpened(null);
    requestAnimationFrame(() => goTo(phone.current?.querySelector<HTMLElement>(`[data-open="${app}"]`)));
  }
  const crossed = last && !picked.off && last.sent;
  const shown = opened ? APPS.filter((a) => a.id === opened) : APPS;

  return (
    <Phone
      label="Demo: choose what crosses over"
      after={
        <>
          <div className="mb-3 space-y-3">
            {shown.map((a) => (
              <div key={a.id} role="group" aria-label={`In ${NAMES[a.id]}`}>
                <OutsideLabel>{NAMES[a.id]}{off.includes(a.id) && ", not sharing"}</OutsideLabel>
                <div className="flex gap-2">
                  {THINGS.filter((t) => t.app === a.id).map((t, i) => <Outside key={t.id} ref={opened && !i ? first : undefined} pressed={picked?.id === t.id} onClick={() => pick(t)}>{t.text}</Outside>)}
                </div>
              </div>
            ))}
            {opened && <div className="flex"><Outside main onClick={back}>Back to the Hub</Outside></div>}
          </div>
          <p aria-live="polite" className="min-h-[60px] text-sm leading-snug text-site-secondary">
            <strong className="text-site-ink">{!last ? "Do something in an app." : picked.off ? `${NAMES[last.app]} isn't sharing.` : crossed ? "The Hub gets one line." : "This stays where it is."}</strong>{" "}
            {!last ? "See what the Hub receives, and what never leaves the app. To stop an app sharing, tap its name in the Hub." : picked.off ? "Nothing new crosses over until you turn it back on. The app itself works as usual." : last.sent ?? last.kept}
          </p>
          <div className="mt-3 border-t border-site-border pt-3">
            <OutsideLabel>Everything the Hub has received</OutsideLabel>
            <ul aria-label="Everything the Hub has received" className="text-sm leading-relaxed text-site-secondary">
              {got.length === 0 ? <li>Nothing yet.</li> : got.map((id) => <li key={id}>{THINGS.find((t) => t.id === id)!.sent}</li>)}
            </ul>
          </div>
        </>
      }
    >
      {opened ? <Opening app={opened} /> : (
        <div ref={phone} className="contents">
          <Header title="Your apps" inner />
          <Page label="Your apps">
            <div className="space-y-3">
              <Card className="px-4 py-1">
                <ul>
                  {APPS.map((a) => (
                    <AppLine key={a.id} app={a.id} sharing={!off.includes(a.id)} onOpen={() => open(a.id)}
                      onShare={(on) => setOff(on ? off.filter((x) => x !== a.id) : [...off, a.id])}
                      about={`${a.tracks}. ${off.includes(a.id) ? "It can’t send to or read from your Hub." : `Last heard from ${got.some((id) => THINGS.find((t) => t.id === id)!.app === a.id) ? "just now" : a.heard}.`}`} />
                  ))}
                </ul>
              </Card>
              {onWay && (
                <Card title="On the way" className="px-4 pb-1 pt-4">
                  <p className="py-3">Lemon chicken orzo, from Recipe Swipe to FreshPrep<span className={`block ${small} ${muted}`}>Sent just now. It arrives when you open the app</span></p>
                </Card>
              )}
            </div>
          </Page>
          <Tabs />
        </div>
      )}
    </Phone>
  );
}

function AppLine({ app, about, sharing, onOpen, onShare }: { app: HubApp; about: string; sharing: boolean; onOpen: () => void; onShare: (on: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const [asking, setAsking] = useState(false);
  const name = useRef<HTMLButtonElement>(null);
  const share = (on: boolean) => {
    onShare(on);
    setAsking(false);
    name.current?.focus({ preventScroll: true }); // the button that was pressed is gone
  };
  return (
    <li className={`py-2 ${ruled}`}>
      <div className="flex items-center gap-3">
        <button ref={name} type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-[56px] min-w-0 flex-1 items-center gap-3 text-left">
          <AppIcon app={app} />
          <span className="min-w-0 flex-1">{NAMES[app]}<span className={`block ${small} ${muted}`}>{sharing ? "Up to date" : "Not sharing with the Hub"}</span></span>
        </button>
        <Button compact kind="plain" data-open={app} onClick={onOpen} aria-label={`Open ${NAMES[app]}`} className="min-w-[88px]">Open</Button>
      </div>
      {open && (
        <div className={`pb-2 pl-[52px] ${small} ${muted}`}>
          <p>{about}</p>
          {!sharing && <Button compact kind="plain" className="mt-2" onClick={() => share(true)}>Start sharing</Button>}
          {sharing && !asking && <Button compact kind="plain" className="mt-2" onClick={() => setAsking(true)}>Stop sharing</Button>}
          {sharing && asking && (
            <div role="group" aria-label={`Stop sharing ${NAMES[app]}`}>
              <p className="mt-2">{NAMES[app]} will be signed out of the Hub. What it already sent stays here, and the app itself keeps working.</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Button compact kind="danger" autoFocus onClick={() => share(false)}>Stop sharing</Button>
                <Button compact kind="plain" onClick={() => share(true)}>Cancel</Button>
              </div>
            </div>
          )}
        </div>
      )}
    </li>
  );
}
