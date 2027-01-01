"use client";
import { useState } from "react";
import { Outside, OutsideLabel, Phone, Progress, WEEKDAYS } from "./hubKit";

// The app's Progress page, on This week (hub: screens/Week.tsx). Why a retry can't count twice: an event's ID is worked
// out from what happened, so sending it again, or from a fresh install, gives the same ID (hub: packages/contracts).

const idOf = (i: number) => `workout-${WEEKDAYS[i].toLowerCase()}`;

export default function HubOnceDemo() {
  const [made, setMade] = useState(0);
  const [waiting, setWaiting] = useState<number[]>([]);
  const [hub, setHub] = useState<number[]>([]);
  const [arrived, setArrived] = useState(0);
  const [online, setOnline] = useState(true);
  const [goal, setGoal] = useState(2200);
  const [note, setNote] = useState({ title: "Finish a workout to start.", body: "Then try to make the Hub count it twice." });

  function deliver(list: number[], why: string) {
    const fresh = list.filter((i) => !hub.includes(i));
    const again = list.length - fresh.length;
    setHub([...hub, ...fresh]);
    setArrived(arrived + list.length);
    setWaiting([]);
    setNote({
      title: !again ? `${fresh.length === 1 ? "1 workout" : `${fresh.length} workouts`} received.` : !fresh.length ? "Nothing new to count." : `${fresh.length} new, ${again} already here.`,
      body: again ? `${why} The Hub knew ${again === 1 ? "that ID" : `those ${again} IDs`}, so the count didn't move${fresh.length ? " for them" : ""}.` : why,
    });
  }
  function send(list: number[], why: string) {
    if (online) return deliver(list, why);
    setWaiting(list);
    setNote({ title: "No signal. Saved on the phone.", body: `${list.length === 1 ? "1 workout is" : `${list.length} workouts are`} waiting, and Brobot still works. Turn the signal back on to send.` });
  }
  function finish() {
    setMade(made + 1);
    send([...waiting, made], "It arrived with its own ID.");
  }
  function signal() {
    setOnline(!online);
    if (online) setNote({ title: "Signal off.", body: "Finish a workout now and see where it goes." });
    else if (waiting.length) deliver(waiting, "Everything that was waiting went at once.");
    else setNote({ title: "Signal on.", body: "Nothing was waiting." });
  }
  const all = Array.from({ length: made }, (_, i) => i);

  return (
    <Phone
      label="Demo: never counted twice"
      after={
        <>
          <p aria-live="polite" className="mb-3 min-h-[60px] text-sm leading-snug text-site-secondary"><strong className="text-site-ink">{note.title}</strong> {note.body}</p>
          <div className="mb-2 flex gap-2">
            <Outside main disabled={made >= 7} onClick={finish}>{made < 7 ? `Finish ${WEEKDAYS[made]}'s workout` : "The week is full"}</Outside>
            <Outside onClick={signal}>Turn signal {online ? "off" : "on"}</Outside>
          </div>
          <div className="mb-4 flex gap-2">
            <Outside disabled={!made} onClick={() => send(all, "Brobot sent everything again.")}>Send it all again</Outside>
            <Outside disabled={!made} onClick={() => send(all, "A fresh install restored its copy and sent the lot.")}>Reinstall Brobot</Outside>
          </div>
          <dl className="mb-4 grid grid-cols-2 gap-2">
            {[["hub", "The Hub counts", hub.length, "Each ID once"], ["plain", "Without IDs", arrived, "Every delivery"]].map(([id, name, n, how]) => (
              <div key={id} className="rounded-lg border border-site-border bg-site-surface px-3 py-2">
                <dt className="text-xs font-medium text-site-muted">{name}</dt>
                <dd><span data-count={id} className={`text-2xl font-bold ${id === "hub" ? "text-site-accent" : "text-site-ink"}`}>{n}</span> <span className="text-xs text-site-muted">{how}</span></dd>
              </div>
            ))}
          </dl>
          <OutsideLabel>What Brobot has sent, by ID</OutsideLabel>
          {made ? (
            <ul className="divide-y divide-site-border text-sm">
              {all.map((i) => <li key={i} className="flex justify-between gap-3 py-1.5 text-site-secondary"><code className="text-[13px]">{idOf(i)}</code><span className="text-site-ink">{hub.includes(i) ? "✓ In the Hub" : "Waiting"}</span></li>)}
            </ul>
          ) : <p className="text-sm text-site-secondary">Nothing yet.</p>}
        </>
      }
    >
      <Progress
        start="week" today={Math.max(0, made - 1)} offline={!online} goal={goal} onGoal={setGoal}
        week={{ workouts: hub.length, practice: 1, meals: 3, within: 0, logged: 0 }}
        totals={{ calories: 0, workouts: hub.length, practice: 1 }}
      />
    </Phone>
  );
}
