"use client";
import { useEffect, useRef, useState } from "react";
import { APPS, AppIcon, Caps, H, HubButton, HubWindow, Panel, Pill, type HubApp } from "./hubKit";

// Today's list and its "next" rule, as the app works them out (hub: app/src/lib/today.ts). Meals have no clock
// time, so they only take a place in the day. A habit that also reminds in Brobot is one thing, shown once.

type Source = Exclude<HubApp, "recipe-swipe">;
type Row = { id: string; name: string; app: Source | "hub"; at?: string; order: number; note: string; act: string; alsoIn?: Source };
const mins = (at: string) => Number(at.slice(0, 2)) * 60 + Number(at.slice(3));
const clock = (at: string) => `${Number(at.slice(0, 2)) % 12 || 12}:${at.slice(3)} ${Number(at.slice(0, 2)) < 12 ? "AM" : "PM"}`;
const ANY = 24 * 60;
const ROWS: Row[] = [
  { id: "lunchbox", name: "Pack lunch", app: "brobot", at: "07:30", order: mins("07:30"), note: "", act: "Done" },
  { id: "oats", name: "Berry overnight oats", app: "freshprep", order: mins("08:00"), note: "Breakfast, 360 cal", act: "Mark as eaten" },
  { id: "chili", name: "Turkey chili", app: "freshprep", order: mins("12:30"), note: "Lunch, 420 cal", act: "Mark as eaten" },
  { id: "push", name: "Push day", app: "brobot", at: "17:30", order: mins("17:30"), note: "30 min", act: "Finish workout" },
  { id: "orzo", name: "Lemon chicken orzo", app: "freshprep", order: mins("18:30"), note: "Dinner, 410 cal", act: "Mark as eaten" },
  { id: "read", name: "Read 10 pages", app: "hub", at: "21:00", order: mins("21:00"), note: "", act: "", alsoIn: "brobot" },
  { id: "stretch", name: "Stretch", app: "hub", order: ANY, note: "Any time", act: "" },
  { id: "scales", name: "Guitar scales", app: "makeperfect", order: ANY + 1, note: "Any time", act: "Finish session" },
];
const TIMES = ["07:15", "12:10", "16:40", "21:05"];
const SOURCES: Source[] = ["brobot", "freshprep", "makeperfect"];
const STILL_NEXT = 30;

/** The first timed thing still to come, then the latest one missed, then the first thing left. */
function nextOf(rows: Row[], now: number) {
  const timed = rows.filter((r) => r.at);
  return timed.find((r) => mins(r.at!) >= now - STILL_NEXT) ?? timed.at(-1) ?? rows[0];
}

export default function HubDayDemo() {
  const [time, setTime] = useState("16:40");
  const [on, setOn] = useState<Source[]>(SOURCES);
  const [done, setDone] = useState<string[]>(["lunchbox", "oats", "chili"]);
  const [open, setOpen] = useState<Row | null>(null);
  const [showDone, setShowDone] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const from = useRef<HTMLElement | null>(null);

  const rows = ROWS.filter((r) => r.app === "hub" || on.includes(r.app))
    .map((r) => (r.alsoIn && !on.includes(r.alsoIn) ? { ...r, at: undefined, order: ANY } : r))
    .sort((a, b) => a.order - b.order);
  const left = rows.filter((r) => !done.includes(r.id));
  const finished = rows.filter((r) => done.includes(r.id));
  const next = left.length ? nextOf(left, mins(time)) : null;
  const note = (r: Row) => [r.at && clock(r.at), r.note || (!r.at && "Any time")].filter(Boolean).join(", ");

  useEffect(() => {
    if (open) sheet.current?.focus({ preventScroll: true });
  }, [open]);
  const visit = (r: Row) => {
    from.current = document.activeElement as HTMLElement;
    setOpen(r);
  };
  const close = () => {
    setOpen(null);
    requestAnimationFrame(() => (from.current?.isConnected ? from.current : null)?.focus({ preventScroll: true }));
  };
  const tick = (id: string) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  const act = (r: Row) => (r.app === "hub" ? tick(r.id) : visit(r));
  const where = (r: Row) => (r.app === "hub" ? "Hub" : APPS[r.app].name);

  return (
    <HubWindow label="One day from every app" title="Today" aside={<span style={{ fontSize: 14, color: H.boxText }}>{clock(time)}</span>}
      footer={
        <div style={{ display: "grid", gap: 10 }}>
          <div role="group" aria-label="Time of day" style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {TIMES.map((t) => <Pill key={t} on={t === time} onClick={() => setTime(t)}>{clock(t)}</Pill>)}
          </div>
          <div role="group" aria-label="Connected apps" style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {SOURCES.map((a) => (
              <Pill key={a} on={on.includes(a)} onClick={() => setOn((o) => (o.includes(a) ? o.filter((x) => x !== a) : [...o, a]))}>
                <AppIcon app={a} size={18} />{APPS[a].name}
              </Pill>
            ))}
          </div>
        </div>
      }
    >
      <div style={{ display: "grid", gap: 12 }}>
        <div aria-live="polite">
          {next ? (
            <div key={next.id} className="hbd-in" style={{ borderRadius: 24, border: `1px solid ${next.app === "hub" ? H.accent : APPS[next.app].ink}`, background: next.app === "hub" ? H.box : APPS[next.app].box, padding: 16 }}>
              <Caps color={H.text}>Next</Caps>
              <p style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2, margin: "4px 0" }}>{next.name}</p>
              <p style={{ fontSize: 14, marginBottom: 12 }}>{note(next)}</p>
              <HubButton onClick={() => act(next)}>{next.app === "hub" ? "Done" : `Open ${where(next)}`}</HubButton>
            </div>
          ) : (
            <Panel className="hbd-in"><p style={{ fontSize: 20, fontWeight: 700 }}>All done for today.</p><p style={{ fontSize: 14, color: H.muted, marginTop: 4 }}>Enjoy the evening.</p></Panel>
          )}
        </div>

        {left.length > 1 && (
          <Panel>
            <Caps>{left.length - 1} more today</Caps>
            <ul style={{ marginTop: 4 }}>
              {left.filter((r) => r !== next).map((r) => (
                <li key={r.id} style={{ borderTop: `1px solid ${H.line}` }}>
                  <button type="button" className="hbd-btn" onClick={() => act(r)} aria-label={`${r.name}, ${note(r)}. ${r.app === "hub" ? "Mark done" : `Open ${where(r)}`}`}
                    style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "9px 2px", minHeight: 52, textAlign: "left" }}>
                    {r.app === "hub" ? <span aria-hidden="true" style={{ width: 24, height: 24, margin: 4, borderRadius: 12, border: `2px solid ${H.outline}`, flexShrink: 0 }} /> : <AppIcon app={r.app} />}
                    <span><span style={{ display: "block", fontSize: 15, color: H.text }}>{r.name}</span><span style={{ display: "block", fontSize: 13, color: H.muted }}>{note(r)}{r.app !== "hub" && ` · ${where(r)}`}</span></span>
                  </button>
                </li>
              ))}
            </ul>
          </Panel>
        )}

        {finished.length > 0 && (
          <Panel style={{ padding: "4px 14px" }}>
            <button type="button" className="hbd-btn" aria-expanded={showDone} onClick={() => setShowDone(!showDone)} style={{ width: "100%", minHeight: 44, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 15, color: H.text }}>
              <span>{finished.length} done today</span><span aria-hidden="true" style={{ color: H.muted }}>{showDone ? "Hide" : "Show"}</span>
            </button>
            {showDone && (
              <ul style={{ paddingBottom: 8 }}>
                {finished.map((r) => <li key={r.id} style={{ fontSize: 14, color: H.muted, padding: "5px 0" }}>✓ {r.name} · {where(r)}</li>)}
              </ul>
            )}
          </Panel>
        )}
        {left.some((r) => r.id === "read") && on.includes("brobot") && (
          <p style={{ fontSize: 13, color: H.muted, padding: "0 4px" }}>Read 10 pages is a Hub habit and a Brobot reminder. It&apos;s one thing to do, so it&apos;s listed once.</p>
        )}
      </div>

      {open && open.app !== "hub" && (
        <div ref={sheet} tabIndex={-1} role="dialog" aria-label={`${where(open)}, ${open.name}`} className="hbd-open" onKeyDown={(e) => e.key === "Escape" && close()}
          style={{ position: "absolute", inset: 0, background: H.bg, outline: "none", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, padding: 24, textAlign: "center" }}>
          <AppIcon app={open.app} size={84} />
          <p style={{ fontSize: 14, color: H.muted }}>Now in {where(open)}</p>
          <p style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.2 }}>{open.name}</p>
          <div style={{ width: "100%", maxWidth: 260, display: "grid", gap: 10, marginTop: 6 }}>
            <HubButton onClick={() => { tick(open.id); close(); }}>{open.act}</HubButton>
            <HubButton quiet onClick={close}>Back to the Hub</HubButton>
          </div>
        </div>
      )}
    </HubWindow>
  );
}
