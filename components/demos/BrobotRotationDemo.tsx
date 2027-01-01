"use client";
import { useEffect, useRef, useState } from "react";
import { amountOf, cap, ChatHeader, Check, Composer, CORE, display, Feed, Minus, minutesOf, Outside, Phone, PlaceIcon, plural, Plus, RoutineTicket, ROUTINES, useLater, type Line, type Load, type Move, type Place, type Routine } from "./brobotKit";

// The app's Workouts page and routine editor (brobot: WorkoutsScreen.tsx and EditorScreen.tsx), with its rotation
// rules (setTimes and advance in src/lib/routines.ts): repeat turns are spread evenly through the others, and only
// finishing the workout that's up next moves the order along.

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const START = 16 * 60 + 45;
const PLACES: Place[] = ["home", "gym"];

type Turn = { id: string; routineId: string };
const TURNS: Turn[] = ROUTINES.map((r) => ({ id: r.id, routineId: r.id }));
const timesIn = (turns: Turn[], id: string) => turns.filter((t) => t.routineId === id).length;

/** Give a workout this many turns, spread evenly through the others. No change leaves the order alone. */
function setTimes(turns: Turn[], routineId: string, times: number): Turn[] {
  const mine = turns.filter((t) => t.routineId === routineId);
  if (times === mine.length) return turns;
  const others = turns.filter((t) => t.routineId !== routineId);
  const mineNow = Array.from({ length: times }, (_, k) => mine[k] ?? { id: k ? `${routineId}-${k}` : routineId, routineId });
  const out: Turn[] = others.length ? [] : [...mineNow];
  others.forEach((t, i) => {
    out.push(t);
    mineNow.forEach((x, k) => Math.floor(((k + 1) * others.length) / times) - 1 === i && out.push(x));
  });
  return out;
}

type Screen = { at: "list" } | { at: "edit"; id: string } | { at: "chat"; id: string; outOfTurn: boolean };

export default function BrobotRotationDemo() {
  const [routines, setRoutines] = useState(ROUTINES);
  const [turns, setTurns] = useState(TURNS);
  const [nextId, setNextId] = useState("push");
  const [screen, setScreen] = useState<Screen>({ at: "list" });
  const [day, setDay] = useState(0);
  const [past, setPast] = useState("");
  const [streak, setStreak] = useState(0);
  const [bonus, setBonus] = useState(0);
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);
  const later = useLater();

  const find = (id: string) => routines.find((r) => r.id === id) ?? CORE;
  const isNew = (id: string) => !routines.some((r) => r.id === id);
  const up = turns.find((t) => t.id === nextId) ?? turns[0];
  const today = DAYS[day % 7];

  function save(r: Routine, times: number) {
    const after = setTimes(turns, r.id, times);
    if (!after.some((t) => t.id === up.id)) {
      const i = turns.indexOf(up);
      setNextId([...turns.slice(i + 1), ...turns.slice(0, i)].find((t) => after.some((a) => a.id === t.id))?.id ?? after[0].id);
    }
    setTurns(after);
    setRoutines(isNew(r.id) ? [...routines, r] : routines.map((x) => (x.id === r.id ? r : x)));
    setScreen({ at: "list" });
  }

  function doToday(id: string) {
    const r = find(id);
    setBonus(0);
    setDone(false);
    setScreen({ at: "chat", id, outOfTurn: up.routineId !== id });
    setLines([{ from: "me", text: r.backup ? `Going with my backup today: ${r.name}.` : `I'm doing ${r.name} today.` }]);
    setTyping(true);
    later(() => {
      setTyping(false);
      setLines((l) => [...l, { from: "him", at: START, text: r.backup ? "**That still counts,** my guy. Here's your ticket." : "**LET'S GO.** Here's your ticket." }, { from: "card", id: "ticket" }]);
    });
  }

  function finish() {
    if (screen.at !== "chat") return;
    const n = streak + 1;
    setDone(true);
    setStreak(n);
    if (!screen.outOfTurn) setNextId(turns[(turns.indexOf(up) + 1) % turns.length].id);
    setPast(`${today}: ${find(screen.id).name}${bonus ? ` + ${bonus} min cardio` : ""}, done.`);
    setLines((l) => [...l, { from: "me", text: "Done!" }, { from: "sticker", ...(n === 1 ? { pose: "cheer" as const, words: "DAY ONE!" } : n % 2 ? { pose: "lift" as const, words: "BOOM!" } : { pose: "flex" as const, words: "STRONG!" }) }, { from: "streak", count: n }]);
  }

  function tomorrow(skipped: boolean) {
    if (skipped) {
      setPast(`${today}: skipped. ${find(up.routineId).name} waited.`);
      setStreak(0);
    }
    setDay(day + 1);
    setScreen({ at: "list" });
  }

  function reset() {
    later(() => {}, 0);
    setRoutines(ROUTINES);
    setTurns(TURNS);
    setNextId("push");
    setScreen({ at: "list" });
    setDay(0);
    setPast("");
    setStreak(0);
    setTyping(false);
  }

  const changed = day > 0 || turns !== TURNS || routines !== ROUTINES;

  return (
    <Phone
      label="Demo: build a rotation"
      after={
        <>
          <p aria-live="polite" className="mb-3 text-sm leading-snug text-site-secondary">
            <strong className="text-site-ink">It&apos;s {today}.</strong> {past || "Open Cardio to change how often it comes up, or do today's workout."}
          </p>
          <div className="flex gap-2">
            {screen.at === "chat" ? (
              done ? <Outside onClick={() => tomorrow(false)}>Next day</Outside> : <Outside onClick={() => { later(() => {}, 0); setTyping(false); setScreen({ at: "list" }); }}>Back to Workouts</Outside>
            ) : (
              <Outside onClick={() => tomorrow(true)}>Skip {today}</Outside>
            )}
            {changed && <Outside onClick={reset}>Start over</Outside>}
          </div>
        </>
      }
    >
      {screen.at === "list" && <List routines={routines} turns={turns} up={up} onOpen={(id) => setScreen({ at: "edit", id })} onDo={doToday} onAdd={isNew(CORE.id) ? () => setScreen({ at: "edit", id: CORE.id }) : undefined} />}
      {screen.at === "edit" && <Editor routine={find(screen.id)} isNew={isNew(screen.id)} times={isNew(screen.id) ? 1 : timesIn(turns, screen.id)} most={turns.length - timesIn(turns, screen.id)} onCancel={() => setScreen({ at: "list" })} onSave={save} />}
      {screen.at === "chat" && (
        <>
          <ChatHeader streak={streak} typing={typing} celebrating={done} />
          <Feed
            start={START}
            lines={lines}
            typing={typing}
            card={() => {
              const at = turns.findIndex((t) => t.routineId === screen.id);
              const addOn = routines.find((r) => r.addOn && r.id !== screen.id);
              return <RoutineTicket routine={find(screen.id)} spot={at < 0 ? undefined : `${at + 1} of ${turns.length} in your rotation`} state={done ? "done" : "open"} onDone={finish} extra={addOn && <Bonus routine={addOn} minutes={bonus} locked={done} onChange={setBonus} />} />;
            }}
          />
          <Composer />
        </>
      )}
    </Phone>
  );
}

const caps = "text-[11px] font-bold leading-[16.5px] tracking-[.6px] text-bro-soft";
const Tag = ({ children }: { children: string }) => <span className="rounded-full border border-bro-accent-border px-2 py-0.5 text-[10px] font-extrabold leading-[15px] tracking-[.6px] text-bro-accent">{children}</span>;

function List({ routines, turns, up, onOpen, onDo, onAdd }: { routines: Routine[]; turns: Turn[]; up: Turn; onOpen: (id: string) => void; onDo: (id: string) => void; onAdd?: () => void }) {
  const [tip, setTip] = useState(true);
  const apart = routines.filter((r) => !timesIn(turns, r.id));
  const doToday = (r: Routine) => (
    <button type="button" onClick={() => onDo(r.id)} className="min-h-12 shrink-0 rounded-2xl border-[1.5px] border-bro-accent-border bg-bro-bar px-4 text-[15px] font-bold text-bro-accent">Do <span className="sr-only">{r.name} </span>today</button>
  );
  return (
    <>
      <header className="flex shrink-0 items-center gap-1.5 border-b border-bro-line bg-bro-bar p-3">
        <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center text-bro-soft">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
        </span>
        <h4 className={`flex-1 text-2xl leading-[1.1] tracking-[-0.5px] ${display}`}>Workouts</h4>
      </header>
      <div tabIndex={0} role="group" aria-label="Workouts page" className="bbd-feed flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto px-4 pb-6 pt-[18px]">
        <div aria-hidden="true" className="flex shrink-0 gap-1 rounded-2xl border-[1.5px] border-bro-line bg-bro-bar p-1 text-sm">
          <span className="flex min-h-11 flex-1 items-center justify-center rounded-xl bg-bro-accent-container font-bold text-bro-on-accent-container">Routines</span>
          <span className="flex min-h-11 flex-1 items-center justify-center font-semibold text-bro-soft">Check-ins</span>
        </div>
        <h5 className={`mt-0.5 ${caps}`}>ROTATION ORDER</h5>
        {tip && (
          <div role="note" className="flex shrink-0 items-center gap-1 rounded-2xl border-[1.5px] border-bro-accent-border bg-bro-accent-tint py-1 pl-3.5 pr-1">
            <p className="min-w-0 flex-1 py-2 text-sm leading-snug">Open one to have it come up more often. The next workout only moves up when you finish it, so doing another one today leaves your order alone.</p>
            <button type="button" onClick={() => setTip(false)} className="min-h-12 shrink-0 px-3 text-[15px] font-bold text-bro-accent">Got it</button>
          </div>
        )}
        <ol className="flex list-none flex-col gap-2.5">
          {turns.map((t, i) => {
            const r = routines.find((x) => x.id === t.routineId)!;
            const next = t.id === up.id;
            return (
              <li key={t.id} className={`flex min-h-20 items-center gap-1 rounded-[20px] py-2 pl-0.5 pr-2 ${next ? "border-2 border-bro-accent bg-bro-accent-tint" : "border-[1.5px] border-bro-field bg-bro-chip"}`}>
                <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center text-[#716D82]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">{[6, 12, 18].flatMap((y) => [9, 15].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.7" />))}</svg>
                </span>
                <span aria-hidden="true" className={`w-6 text-[22px] ${display} ${next ? "text-bro-accent" : "text-[#716D82]"}`}>{i + 1}</span>
                <button type="button" onClick={() => onOpen(r.id)} className="flex min-h-14 min-w-0 flex-1 flex-col justify-center gap-1 text-left">
                  {next && <span className="self-start rounded-full bg-bro-accent px-[9px] py-[3px] text-[10px] font-extrabold leading-[15px] tracking-[.8px] text-bro-on-accent">UP NEXT</span>}
                  <span className={`w-full truncate text-xl leading-[1.1] ${display}`}><span className="sr-only">Edit </span>{r.name}</span>
                  <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] leading-[19.5px] text-bro-soft">
                    {PLACES.map((p) => <span key={p} className="inline-flex items-center gap-1 whitespace-nowrap"><PlaceIcon place={p} size={14} />{minutesOf(r[p])} min</span>)}
                    {r.addOn && <Tag>ADD-ON</Tag>}
                  </span>
                </button>
                {doToday(r)}
              </li>
            );
          })}
        </ol>
        {apart.length > 0 && (
          <section className="mt-3 flex flex-col gap-2.5">
            <h5 className={caps}>NOT IN THE ROTATION</h5>
            {apart.map((r) => (
              <div key={r.id} className="flex min-h-20 items-center gap-2 rounded-[20px] border-[1.5px] border-bro-field bg-bro-chip py-2 pl-4 pr-3">
                <button type="button" onClick={() => onOpen(r.id)} className="flex min-h-14 min-w-0 flex-1 flex-col justify-center gap-1 text-left">
                  <span className={`w-full truncate text-xl leading-[1.1] ${display}`}><span className="sr-only">Edit </span>{r.name}</span>
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-bro-soft">
                    {minutesOf(r.home)} min · {plural(r.home.length, "exercise")}
                    {r.backup && <Tag>BACKUP</Tag>}
                    {r.addOn && <Tag>ADD-ON</Tag>}
                  </span>
                </button>
                {doToday(r)}
              </div>
            ))}
          </section>
        )}
      </div>
      {onAdd && (
        <div className="bbd-bar shrink-0 border-t border-bro-line bg-bro-bar px-4 pb-4 pt-3">
          <button type="button" onClick={onAdd} className={`flex min-h-[54px] w-full items-center justify-center gap-2 rounded-[18px] bg-bro-accent text-[19px] text-bro-on-accent ${display}`}><Plus />Add routine</button>
        </div>
      )}
    </>
  );
}

/** Bonus work on the end of the ticket, with adjustable minutes. */
function Bonus({ routine, minutes, locked, onChange }: { routine: Routine; minutes: number; locked: boolean; onChange: (n: number) => void }) {
  const full = minutesOf(routine.home);
  if (locked && !minutes) return null;
  return (
    <section aria-label="Add-ons" className="flex flex-col gap-2 px-[18px] pt-3">
      <h5 className={caps}>BONUS</h5>
      {minutes ? (
        <div className="rounded-2xl border-[1.5px] border-bro-accent-border bg-bro-accent-tint py-1.5 pl-3.5 pr-1.5">
          <div className="flex min-h-12 items-center gap-1">
            <span className="min-w-0 flex-1 text-[15px] font-semibold leading-tight">{routine.name}</span>
            {!locked && <button type="button" aria-label={`Fewer minutes of ${routine.name}`} disabled={minutes <= 5} onClick={() => onChange(minutes - 5)} className="flex h-12 w-11 items-center justify-center disabled:opacity-30"><Minus /></button>}
            <output aria-live="polite" className={`min-w-[52px] whitespace-nowrap text-center text-lg text-bro-accent ${display}`}>{minutes} min</output>
            {!locked && <button type="button" aria-label={`More minutes of ${routine.name}`} disabled={minutes >= 60} onClick={() => onChange(minutes + 5)} className="flex h-12 w-11 items-center justify-center disabled:opacity-30"><Plus size={16} /></button>}
            {!locked && <button type="button" aria-label={`Take off ${routine.name}`} onClick={() => onChange(0)} className="flex h-12 w-10 items-center justify-center text-bro-soft"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>}
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => onChange(full)} className="flex min-h-12 items-center justify-between gap-2 rounded-2xl border-[1.5px] border-dashed border-bro-accent-border px-3.5 text-left text-[15px] font-bold text-bro-accent">
          <span>+ {routine.name}</span>
          <span className="shrink-0 text-[13px] font-semibold text-bro-soft">{full} min</span>
        </button>
      )}
    </section>
  );
}

const box = "rounded-xl border-[1.5px] border-bro-field bg-bro-ink";
const LOADS: { load: Load; label: string }[] = [{ load: null, label: "Body" }, { load: "light", label: "Light" }, { load: "medium", label: "Medium" }, { load: "heavy", label: "Heavy" }];
const UNITS = [{ unit: "reps", label: "Reps", start: 12 }, { unit: "secs", label: "Secs", start: 45 }, { unit: "mins", label: "Mins", start: 15 }] as const;

function Editor({ routine, isNew, times: before, most, onCancel, onSave }: { routine: Routine; isNew: boolean; times: number; most: number; onCancel: () => void; onSave: (r: Routine, times: number) => void }) {
  const [draft, setDraft] = useState(routine);
  const [times, setTimesTo] = useState(before);
  const [place, setPlace] = useState<Place>("home");
  const page = useRef<HTMLDivElement>(null);
  const moves = draft[place];
  const backup = !!draft.backup && times === 0;

  // A one-exercise workout opens on its settings, which is what this demo is about.
  useEffect(() => {
    if (routine.home.length === 1 && page.current) page.current.scrollTop = page.current.scrollHeight;
  }, [routine]);

  const patch = (i: number, change: Partial<Move>) => setDraft({ ...draft, [place]: moves.map((x, k) => (k === i ? { ...x, ...change } : x)) });

  return (
    <>
      <header className="bbd-bar flex shrink-0 items-center gap-2 border-b border-bro-line bg-bro-bar p-3">
        <button type="button" onClick={onCancel} className="flex min-h-11 min-w-[72px] items-center pl-1.5 text-[15px] font-semibold text-bro-soft">Cancel</button>
        <h4 className={`flex-1 text-center text-[22px] tracking-[-0.4px] ${display}`}>{isNew ? "New" : "Edit"} {backup ? "backup" : "routine"}</h4>
        <span className="flex min-w-[72px] justify-end pr-1.5"><span className="whitespace-nowrap rounded-full border border-bro-accent-border bg-bro-accent-tint px-2.5 py-[5px] text-xs font-bold text-bro-accent">About {minutesOf(moves)} min</span></span>
      </header>
      <div ref={page} tabIndex={0} role="group" aria-label={`${isNew ? "New" : "Edit"} ${routine.name}`} className="bbd-feed flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-[18px]">
        <div className="flex flex-col gap-1.5">
          <span className={caps}>{backup ? "BACKUP NAME" : "ROUTINE NAME"}</span>
          <span className={`flex h-[54px] items-center px-4 text-2xl ${box} ${display}`}>{draft.name}</span>
        </div>

        <div role="group" aria-label="Version" className="flex flex-col gap-2">
          <span className={caps}>VERSION</span>
          <div className="flex gap-1.5 rounded-[18px] border-[1.5px] border-bro-line bg-bro-bar p-1">
            {PLACES.map((p) => (
              <button key={p} type="button" aria-pressed={place === p} onClick={() => setPlace(p)} className={`flex min-h-[60px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[14px] p-1.5 ${place === p ? "bg-bro-accent text-bro-on-accent" : "text-[#BAB6C7]"}`}>
                <span className="flex items-center gap-1.5"><PlaceIcon place={p} size={18} /><span className={`text-lg ${display}`}>{cap(p)}</span></span>
                <span className="text-[11px] font-semibold opacity-80">{plural(draft[p].length, "exercise")} · {minutesOf(draft[p])} min</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-bro-muted">{minutesOf(draft.home) === minutesOf(draft.gym) ? `Both versions run about ${minutesOf(draft.home)} min. Nice and even.` : `These are ${Math.abs(minutesOf(draft.home) - minutesOf(draft.gym))} min apart. Aim for about the same time.`}</p>
        </div>

        <div className="flex items-baseline justify-between">
          <h5 className={caps}>EXERCISES</h5>
          <span className="text-xs text-bro-muted">{plural(moves.length, "exercise")} · {plural(moves.reduce((n, e) => n + e.sets, 0), "set")}</span>
        </div>
        <ol className="flex list-none flex-col gap-2.5">
          {moves.map((x, i) => (
            <li key={x.name} aria-label={`${x.name}, ${amountOf(x)}`} className="flex flex-col gap-2.5 rounded-[20px] border-[1.5px] border-bro-field bg-bro-chip p-3">
              <div className="flex flex-col gap-[5px]">
                <span className={caps}>EXERCISE {i + 1}</span>
                <span className={`flex h-11 items-center px-3 text-base font-semibold ${box}`}>{x.name}</span>
              </div>
              <div className="flex flex-wrap items-end gap-2">
                <div className="flex flex-col gap-[5px]">
                  <span className={caps}>SETS</span>
                  <div className={`flex h-11 items-center ${box}`}>
                    <button type="button" aria-label={`Fewer sets of ${x.name}`} onClick={() => patch(i, { sets: Math.max(1, x.sets - 1) })} className="flex h-11 w-10 items-center justify-center"><Minus /></button>
                    <output aria-live="polite" className={`min-w-[22px] text-center text-xl ${display}`}>{x.sets}</output>
                    <button type="button" aria-label={`More sets of ${x.name}`} onClick={() => patch(i, { sets: Math.min(10, x.sets + 1) })} className="flex h-11 w-10 items-center justify-center"><Plus size={16} /></button>
                  </div>
                </div>
                <div className="flex flex-col gap-[5px]">
                  <span className={caps}>TYPE</span>
                  <div role="group" aria-label={`How ${x.name} is counted`} className={`flex h-11 gap-0.5 p-[3px] ${box}`}>
                    {UNITS.map((u) => <button key={u.unit} type="button" aria-pressed={x.unit === u.unit} onClick={() => x.unit !== u.unit && patch(i, { unit: u.unit, amount: u.start, ...(u.unit === "mins" ? { sets: 1 } : {}) })} className={`min-w-[40px] flex-1 rounded-[9px] px-1 text-[13px] font-bold ${x.unit === u.unit ? "bg-bro-accent text-bro-on-accent" : "text-bro-soft"}`}>{u.label}</button>)}
                  </div>
                </div>
                <label className="flex min-w-[48px] flex-1 flex-col gap-[5px]">
                  <span className={caps}>{x.unit.toUpperCase()}</span>
                  <input type="number" inputMode="numeric" min={1} max={120} value={x.amount || ""} onChange={(e) => patch(i, { amount: Math.min(120, Math.max(0, Math.round(Number(e.target.value)))) })} className={`h-11 w-full px-1 text-center text-xl outline-none focus:border-bro-accent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none ${box} ${display}`} />
                </label>
              </div>
              <div className="flex flex-col gap-[5px]">
                <span className={caps}>WEIGHT</span>
                <div role="group" aria-label={`Weight for ${x.name}`} className={`flex h-11 gap-0.5 p-[3px] ${box}`}>
                  {LOADS.map((l) => <button key={l.label} type="button" aria-pressed={x.load === l.load} onClick={() => patch(i, { load: l.load })} className={`flex-1 rounded-[9px] px-1 text-sm font-bold ${x.load === l.load ? "bg-bro-accent text-bro-on-accent" : "text-bro-soft"}`}>{l.label}</button>)}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <section aria-label="When it comes up" className="flex shrink-0 flex-col rounded-[20px] border-[1.5px] border-bro-field bg-bro-chip px-3.5">
          <h5 className={`pt-3.5 ${caps}`}>WHEN IT COMES UP</h5>
          <Toggle title="In the rotation" note={times ? "Brobot hands it out when its turn comes." : "Kept separate. Start it yourself from Workouts."} on={times > 0} disabled={most === 0} onChange={(on) => setTimesTo(on ? 1 : 0)} />
          {times > 0 && most > 1 && (
            <div className="flex items-center gap-3 border-t border-bro-line py-3">
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold">How often</p>
                <p className="mt-0.5 text-[13px] leading-snug text-bro-muted">{times >= most ? "Between every other workout." : times === 1 ? "Once each time through." : `${times} times each time through, spread out.`}</p>
              </div>
              <div className={`flex h-12 shrink-0 items-center ${box}`}>
                <button type="button" aria-label="Comes up less often" disabled={times <= 1} onClick={() => setTimesTo(times - 1)} className="flex h-12 w-12 items-center justify-center disabled:opacity-30"><Minus /></button>
                <output aria-live="polite" className={`min-w-[22px] text-center text-xl ${display}`}>{times}</output>
                <button type="button" aria-label="Comes up more often" disabled={times >= most} onClick={() => setTimesTo(times + 1)} className="flex h-12 w-12 items-center justify-center disabled:opacity-30"><Plus size={16} /></button>
              </div>
            </div>
          )}
          {times === 0 && <Toggle title="Backup workout" note="The bare minimum, for days when nothing else is going to happen. It still counts as a done day." on={!!draft.backup} onChange={(on) => setDraft({ ...draft, backup: on })} />}
          <Toggle title="Available as an add-on" note="Put it on the end of any workout as a bonus, and set the minutes that day." on={!!draft.addOn} onChange={(on) => setDraft({ ...draft, addOn: on })} />
        </section>
      </div>
      <div className="bbd-bar shrink-0 border-t border-bro-line bg-bro-bar px-4 pb-4 pt-3">
        <button type="button" disabled={moves.some((x) => !x.amount)} onClick={() => onSave({ ...draft, backup }, times)} className={`flex min-h-[54px] w-full items-center justify-center gap-2 rounded-[18px] bg-bro-accent text-[19px] text-bro-on-accent disabled:opacity-40 ${display}`}><Check size={18} width={3} />Save {backup ? "backup" : "routine"}</button>
      </div>
    </>
  );
}

function Toggle({ title, note, on, disabled, onChange }: { title: string; note: string; on: boolean; disabled?: boolean; onChange: (on: boolean) => void }) {
  return (
    <div className="flex items-center gap-3 border-t border-bro-line py-3 first-of-type:border-t-0">
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-semibold">{title}</p>
        <p className="mt-0.5 text-[13px] leading-snug text-bro-muted">{note}</p>
      </div>
      <button type="button" role="switch" aria-checked={on} aria-label={title} disabled={disabled} onClick={() => onChange(!on)} className="flex h-12 w-14 shrink-0 items-center disabled:opacity-50">
        <span className={`relative block h-8 w-14 rounded-full transition ${on ? "bg-bro-accent" : "bg-bro-chip-line"}`}><span className={`absolute top-1 h-6 w-6 rounded-full transition-all ${on ? "left-7 bg-bro-on-accent" : "left-1 bg-bro-text"}`} /></span>
      </button>
    </div>
  );
}
