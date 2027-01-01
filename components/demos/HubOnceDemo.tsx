"use client";
import { useState } from "react";
import { AppIcon, Caps, H, HubButton, HubWindow, Panel, Pill } from "./hubKit";

// Why a retry can't count twice: an event's ID is worked out from what happened, so sending it again, or sending
// it from a fresh install, gives the same ID (hub: packages/contracts).

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const idOf = (i: number) => `workout-${DAYS[i].toLowerCase()}`;
type Note = { title: string; body: string };

export default function HubOnceDemo() {
  const [made, setMade] = useState(0);
  const [waiting, setWaiting] = useState<number[]>([]);
  const [hub, setHub] = useState<number[]>([]);
  const [arrived, setArrived] = useState(0);
  const [online, setOnline] = useState(true);
  const [note, setNote] = useState<Note>({ title: "Finish a workout to start.", body: "Then try to make the Hub count it twice." });

  function deliver(list: number[], why: string) {
    const fresh = list.filter((i) => !hub.includes(i));
    const again = list.length - fresh.length;
    setHub([...hub, ...fresh]);
    setArrived(arrived + list.length);
    setWaiting([]);
    setNote({
      title: !again ? `${fresh.length === 1 ? "1 workout" : `${fresh.length} workouts`} received.` : !fresh.length ? "Nothing new to count." : `${fresh.length} new, ${again} already here.`,
      body: again ? `${why} The Hub knew ${again === 1 ? "that ID" : `those ${again} IDs`}, so the count didn't move.` : why,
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
    if (online) {
      setOnline(false);
      setNote({ title: "Signal off.", body: "Finish a workout now and see where it goes." });
    } else {
      setOnline(true);
      if (waiting.length) deliver(waiting, "Everything that was waiting went at once.");
      else setNote({ title: "Signal on.", body: "Nothing was waiting." });
    }
  }
  const all = Array.from({ length: made }, (_, i) => i);

  return (
    <HubWindow label="Never counted twice" title="This week" aside={<Pill on={online} onClick={signal}>Signal {online ? "on" : "off"}</Pill>}
      footer={
        <div style={{ display: "grid", gap: 8 }}>
          <HubButton onClick={finish} disabled={made >= 7}>{made < 7 ? `Finish ${DAYS[made]}'s workout` : "The week is full"}</HubButton>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <HubButton quiet disabled={!made} onClick={() => send(all, "Brobot sent everything again.")}>Send it all again</HubButton>
            <HubButton quiet disabled={!made} onClick={() => send(all, "A fresh install restored its copy and sent the lot.")}>Reinstall Brobot</HubButton>
          </div>
        </div>
      }
    >
      <div style={{ display: "grid", gap: 12 }}>
        <div aria-live="polite" style={{ minHeight: 92 }}>
          <div key={note.title + arrived + String(online)} className="hbd-in" style={{ borderRadius: 18, padding: 14, border: `1px solid ${online ? H.accent : H.line}`, background: online ? H.box : H.raised }}>
            <p style={{ fontSize: 15, fontWeight: 700 }}>{note.title}</p>
            <p style={{ fontSize: 14, lineHeight: 1.45, marginTop: 3, color: online ? H.boxText : H.muted }}>{note.body}</p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Panel>
            <Caps>Hub&apos;s count</Caps>
            <p data-count="hub" style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.15, color: H.accent }}>{hub.length}</p>
            <p style={{ fontSize: 13, color: H.muted, lineHeight: 1.4 }}>Each ID once</p>
          </Panel>
          <Panel>
            <Caps>Without IDs</Caps>
            <p data-count="plain" style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.15 }}>{arrived}</p>
            <p style={{ fontSize: 13, color: H.muted, lineHeight: 1.4 }}>Every delivery</p>
          </Panel>
        </div>

        <Panel>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <AppIcon app="brobot" size={28} /><p style={{ fontSize: 15, fontWeight: 600 }}>On the phone</p>
          </div>
          {made === 0 && <p style={{ fontSize: 14, color: H.muted }}>No workouts yet.</p>}
          <ul>
            {all.map((i) => (
              <li key={i} className="hbd-in" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0 10px", fontSize: 14, padding: "7px 0", borderTop: `1px solid ${H.line}` }}>
                <code style={{ fontSize: 13 }}>{idOf(i)}</code>
                <span style={{ color: hub.includes(i) ? H.good : H.amber }}>{hub.includes(i) ? "✓ In the Hub" : "Waiting"}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </HubWindow>
  );
}
