"use client";
import { useRef, useState } from "react";
import AppMark from "@/components/ui/AppMark";
import { Button, Card, display, Header, muted, Outside, OutsideLabel, Page, Phone, Row, small, Tabs, Tile } from "./hubKit";

// The app's optional lock (hub: AppLock.java, and AppLock in screens/Settings.tsx). It asks after a minute away, and
// turning it off takes the same proof as getting in. Android draws the real prompt, so this one is a stand-in.

const AWAY = [{ label: "Leave for 30 seconds", seconds: 30 }, { label: "Leave for 5 minutes", seconds: 300 }];
type Ask = "on" | "off" | "unlock";
const TITLE: Record<Ask, string> = { on: "Lock the Hub", off: "Turn off the lock", unlock: "Unlock the Hub" };

export default function HubLockDemo() {
  const [on, setOn] = useState(false);
  const [locked, setLocked] = useState(false);
  const [asking, setAsking] = useState<Ask | null>(null);
  const [said, setSaid] = useState<[string, string]>(["Turn on the lock.", "Then leave the Hub and come back."]);
  const yes = useRef<HTMLButtonElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const open = useRef<HTMLButtonElement>(null);
  const focus = (el: typeof yes) => requestAnimationFrame(() => el.current?.focus({ preventScroll: true }));

  function ask(what: Ask) {
    setAsking(what);
    focus(yes);
  }
  function answer(ok: boolean) {
    const what = asking;
    setAsking(null);
    if (ok && what === "unlock") {
      setLocked(false);
      setSaid(["Unlocked.", "Android checked the fingerprint. The Hub only hears yes or no."]);
    } else if (ok) {
      setOn(what === "on");
      setSaid(what === "on" ? ["The lock is on.", "Leave the Hub and come back to see when it asks."] : ["The lock is off.", "Turning it off took a fingerprint too."]);
    }
    focus(!ok && what === "unlock" ? open : toggle);
  }
  function leave(seconds: number) {
    if (on && seconds >= 60) {
      setLocked(true);
      setSaid(["Locked.", "You were away for more than a minute, so the Hub stays covered."]);
      ask("unlock");
      return;
    }
    setSaid(on ? ["Still open.", "Under a minute away doesn't count as leaving."] : ["Still open.", "The lock is off, so the Hub never asks."]);
  }

  return (
    <Phone
      label="Demo: lock the Hub"
      after={
        <>
          <OutsideLabel>Put the phone down, then come back</OutsideLabel>
          <div className="mb-3 flex gap-2">
            {AWAY.map((a) => <Outside key={a.seconds} disabled={locked || !!asking} onClick={() => leave(a.seconds)}>{a.label}</Outside>)}
          </div>
          <p aria-live="polite" className="min-h-10 text-sm leading-snug text-site-secondary"><strong className="text-site-ink">{said[0]}</strong> {said[1]}</p>
        </>
      }
    >
      <div className="contents" inert={!!asking}>
        {locked ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <span className="overflow-hidden rounded-full"><AppMark slug="hub" size={72} /></span>
            <h4 className="mt-5 text-[20px] leading-7">The Hub is locked</h4>
            <Button ref={open} className="mt-7 !w-[200px]" onClick={() => ask("unlock")}>Unlock</Button>
          </div>
        ) : (
          <>
            <Header title="Settings" inner />
            <Page label="Settings">
              <div className="space-y-3">
                <Card className="px-4 py-1">
                  <ul>
                    <Row chevron lead={<Tile source="hub" icon="grid" />} title="Your apps" note="Install, open and check them" />
                    <Row chevron lead={<Tile source="hub" icon="home" />} title="Home screen widgets" note="See your day without opening the Hub" />
                    <Row chevron lead={<Tile source="hub" icon="target" />} title="Your data" note="Back up, spreadsheet, delete" />
                  </ul>
                </Card>
                <Card className="px-4 py-2">
                  <button ref={toggle} type="button" role="switch" aria-checked={on} onClick={() => ask(on ? "off" : "on")} className="flex min-h-[56px] w-full items-center gap-3 text-left">
                    <span className="min-w-0 flex-1">Lock the Hub<span className={`block ${small} ${muted}`}>{on ? "Locks a minute after you leave. Widgets still show" : "Opens with your fingerprint, face or PIN"}</span></span>
                    <span aria-hidden="true" className={`relative h-8 w-14 shrink-0 rounded-full border-[1.5px] ${on ? "border-[#70b8ff] bg-[#70b8ff]" : "border-[#696e77] bg-[#212225]"}`}>
                      <span className={`absolute top-1/2 h-6 w-6 -translate-y-1/2 rounded-full ${on ? "right-1 bg-[#10120e]" : "left-1 bg-[#edeef0]"}`} />
                    </span>
                  </button>
                </Card>
              </div>
            </Page>
            <Tabs />
          </>
        )}
      </div>
      {asking && (
        <div className="absolute inset-0 z-30 flex items-end bg-black/60">
          <div role="dialog" aria-label={TITLE[asking]} onKeyDown={(e) => { if (e.key === "Escape") answer(false); }} className="hbd-rise w-full rounded-t-[28px] bg-[#212225] p-6 text-center">
            <p className={`text-[20px] leading-7 ${display}`}>{TITLE[asking]}</p>
            <p className={`mb-5 mt-1 ${small} ${muted}`}>Your phone asks for this</p>
            <Button ref={yes} onClick={() => answer(true)}>Use fingerprint</Button>
            <Button kind="plain" className="mt-2" onClick={() => answer(false)}>Cancel</Button>
          </div>
        </div>
      )}
    </Phone>
  );
}
