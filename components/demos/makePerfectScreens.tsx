"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  activeRoutines, addRep, addSet, ago, bestStreak, Btn, c, Chips, clock, countsDown, DAY_LONG, DayPicker, DAYS, daysText, dueToday, duration, Empty, entered, finished, fresh, fromResult, fullDate, hitsIn,
  Icon, IconBtn, Logo, mainSubject, Medal, MILESTONES, monthOf, newRanks, Note, NoteField, NumberField, Outside, Phone, planWeek, plural, practiced, Problem, RANK_COLORS, rankOf, record, removeRep, removeSet,
  resultText, rings, RowText, runTo, secondsIn, SectionHead, SelectField, SessionTarget, Sheet, shortDate, sizeOf, Stat, STATUS, streak, tally, targetText, TextField, timedSets, TODAY, trend, TriesTarget, uid, unlock, weeks,
  type Data, type Entry, type Exercise, type IconName, type Live, type Metrics, type Milestone, type Result, type Routine, type Session, type Status,
} from "./makePerfectKit";

// The MakePerfect app's screens, working together as they do in the app (makeperfect: src/js). Each demo starts the
// same small app in a different place. Left out: settings, editing the skill library, the Hub and importing a file.

type Screen = "home" | "routines" | "builder" | "subject" | "exercise" | "session" | "complete" | "detail" | "progress" | "history" | "welcome" | "pick" | "pack" | "own";
export type Route = { screen: Screen; id?: string };
type Turn = "tab" | "deeper" | "back" | null;
type Toast = { text: string; action?: string; onAction?: () => void };
type Draw = (app: App) => ReactNode;

const TAB_OF: Partial<Record<Screen, Screen>> = { home: "home", routines: "routines", builder: "routines", subject: "routines", exercise: "routines", progress: "progress", history: "progress", detail: "progress" };
const TABS: [Screen, IconName, string][] = [["home", "today", "Today"], ["routines", "routines", "Routines"], ["progress", "progress", "Progress"]];

function useApp(seed: Data, start: Route[]) {
  const [data, setData] = useState(seed);
  const [nav, setNav] = useState<{ trail: Route[]; turn: Turn }>({ trail: start, turn: null });
  const [sheet, setSheet] = useState<{ draw: Draw } | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  /** When the running timer started, and the seconds already on it. */
  const [ticking, setTicking] = useState<{ since: number; base: number } | null>(null);
  const [tipSeen, setTipSeen] = useState(false);
  const [won, setWon] = useState<{ id: string; ranks: ReturnType<typeof newRanks>; milestones: string[] } | null>(null);
  const [run, setRun] = useState(0);
  const opener = useRef<Element | null>(null);

  const route = nav.trail[nav.trail.length - 1];
  const go = (...trail: Route[]) => { setSheet(null); setNav({ trail, turn: "tab" }); };
  const open = (to: Route) => { setSheet(null); setNav({ trail: [...nav.trail, to], turn: "deeper" }); };
  const back = () => { setSheet(null); setNav({ trail: nav.trail.length > 1 ? nav.trail.slice(0, -1) : [{ screen: "home" }], turn: "back" }); };
  const openSheet = (draw: Draw) => { opener.current = document.activeElement; setSheet({ draw }); };
  const closeSheet = () => setSheet(null);
  useEffect(() => {
    if (sheet || !opener.current) return;
    if (opener.current.isConnected) (opener.current as HTMLElement).focus({ preventScroll: true });
    opener.current = null;
  }, [sheet]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), toast.action ? 8000 : 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const say = (text: string) => setToast({ text });
  /** Changes the data, says so, and offers to put it back. */
  const withUndo = (text: string, next: Data) => { setData(next); setToast({ text, action: "Undo", onAction: () => setData(data) }); };
  const setSession = (s: Session) => setData((d) => ({ ...d, sessions: d.sessions.map((x) => (x.id === s.id ? s : x)) }));
  const setRoutine = (r: Routine) => setData((d) => ({ ...d, routines: d.routines.map((x) => (x.id === r.id ? r : x)) }));
  const setLive = (sessionId: string, entryId: string, change: (s: Live) => Live) => setData((d) => ({ ...d, sessions: d.sessions.map((s) => (s.id === sessionId ? { ...s, at: entryId, live: { ...s.live, [entryId]: change(liveOf(s, entryId)) } } : s)) }));

  /** Starts a routine, or picks up the session of it that's still open. `from` is a changed copy of the data to start in. */
  function startRoutine(r: Routine, from: Data = data, trail: Route[] = nav.trail) {
    if (!r.entries.length) { go({ screen: "routines" }, { screen: "builder", id: r.id }); say("Add an exercise first, then start."); return; }
    const session = from.sessions.find((s) => s.routine === r.id && !s.done) ?? { id: uid("session"), routine: r.id, name: r.name, day: TODAY, results: [], done: false };
    setData({ ...from, sessions: [...from.sessions.filter((s) => s.id !== session.id), session] });
    setSheet(null);
    setNav({ trail: [...trail, { screen: "session", id: session.id }], turn: "deeper" });
  }
  function finish(s: Session) {
    const done: Session = { ...s, done: true, at: undefined, live: undefined };
    const next = unlock({ ...data, sessions: [...data.sessions.filter((x) => x.id !== s.id), done] });
    setWon({ id: s.id, ranks: newRanks(next, done), milestones: next.unlocked.filter((id) => !data.unlocked.includes(id)) });
    setData(next);
    setTicking(null);
    setToast(null);
    setSheet(null);
    setNav({ trail: [{ screen: "home" }, { screen: "complete", id: s.id }], turn: "deeper" });
  }
  function reset() {
    setData(seed);
    setNav({ trail: start, turn: null });
    setSheet(null);
    setToast(null);
    setTicking(null);
    setTipSeen(false);
    setWon(null);
    setRun(run + 1);
  }
  const changed = data !== seed || nav.trail !== start;
  return { data, setData, nav, route, go, open, back, sheet, openSheet, closeSheet, toast, setToast, say, withUndo, setSession, setRoutine, setLive, startRoutine, finish, ticking, setTicking, tipSeen, setTipSeen, won, run, reset, changed };
}
export type App = ReturnType<typeof useApp>;

const liveOf = (s: Session, entryId: string): Live => {
  const saved = s.results.find((r) => r.entry === entryId);
  return s.live?.[entryId] ?? (saved ? fromResult(saved) : fresh());
};

const SCREENS: Record<Screen, (p: { app: App; id: string }) => ReactNode> = {
  home: Today, routines: Routines, builder: Builder, subject: Subject, exercise: ExerciseScreen, session: SessionScreen, complete: Complete, detail: Detail, progress: Progress, history: History, welcome: Welcome, pick: PickSkill, pack: Pack, own: Own,
};

/** The app, in a phone. `outside` is for what only the demo needs. */
export function MakePerfect({ label, seed, start, outside }: { label: string; seed: Data; start: Route[]; outside?: (app: App) => ReactNode }) {
  const app = useApp(seed, start);
  const { route, nav, data } = app;
  const phone = useRef<HTMLDivElement>(null);
  const page = `${app.run}/${nav.trail.length}/${route.screen}/${route.id ?? ""}`;
  const shown = useRef(page);
  useEffect(() => {
    if (shown.current === page) return;
    shown.current = page;
    // Tells screen readers the screen changed, unless the tap was on the demo's own buttons.
    const on = document.activeElement;
    if (!on || on === document.body || phone.current?.contains(on)) phone.current?.querySelector<HTMLElement>("[data-title]")?.focus({ preventScroll: true });
  }, [page]);

  const Shown = SCREENS[route.screen];
  const setup = ["welcome", "pick", "pack", "own"].includes(route.screen);
  const due = dueToday(data).length;
  const session = route.screen === "session" ? data.sessions.find((s) => s.id === route.id) : undefined;
  const timed = session && timerLeft(data, session);
  return (
    <Phone
      label={label}
      after={(outside || app.changed) && <>
        {timed && <Outside onClick={() => { app.setLive(session.id, timed.id, (s) => runTo(timed.m, s, timed.m.time!)); app.setTicking(null); }}>Finish the timer</Outside>}
        {outside?.(app)}
        {app.changed && <Outside onClick={app.reset}>Start over</Outside>}
      </>}
    >
      <div ref={phone} className="flex min-h-0 flex-1 flex-col" inert={!!app.sheet}>
        <div key={page} className={c("screen", nav.turn && `m-${nav.turn}`)}><Shown app={app} id={route.id ?? ""} /></div>
        {!setup && route.screen !== "session" && (
          <div className={c("bottom-nav")} role="group" aria-label="Main">
            {TABS.map(([tab, icon, text]) => {
              const active = TAB_OF[route.screen] === tab;
              return (
                <button key={tab} type="button" className={c(active && "active")} aria-current={active ? "page" : undefined} onClick={() => app.go({ screen: tab })}>
                  <span className={c("nav-icon")}><Icon name={icon} />{tab === "home" && due > 0 && <span className={c("nav-badge")} />}</span>
                  <span>{text}{tab === "home" && due > 0 && <span className="sr-only">, {due} left to practice</span>}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
      {app.sheet?.draw(app)}
      <div role="status">
        {app.toast && (
          <div className={c("toast m-rise")}>
            <span className={c("toast-text")}>{app.toast.text}</span>
            {app.toast.action && <button type="button" className={c("toast-action")} onClick={() => { app.toast?.onAction?.(); app.setToast(null); }}>{app.toast.action}</button>}
            <IconBtn icon="close" label="Close message" cls="toast-close" onClick={() => app.setToast(null)} />
          </div>
        )}
      </div>
    </Phone>
  );
}

/** The open exercise, when it has a countdown nobody has sat through yet. */
function timerLeft(data: Data, session: Session): Entry | undefined {
  const entries = data.routines.find((r) => r.id === session.routine)?.entries ?? [];
  const e = entries[openAt(session, entries)];
  if (!e || !countsDown(e.m)) return undefined;
  const s = liveOf(session, e.id);
  return (timedSets(e.m) ? s.sets < e.m.sets! : s.total === 0) ? e : undefined;
}

/* ── Parts of a screen ── */

const Title = ({ children }: { children: ReactNode }) => <h4 data-title tabIndex={-1} className={c("top-bar-title")}>{children}</h4>;
const Bar = ({ title, onBack, children }: { title: string; onBack: () => void; children?: ReactNode }) => <div className={c("top-bar")}><IconBtn icon="back" label="Back" onClick={onBack} /><Title>{title}</Title>{children}</div>;
const Body = ({ label, children }: { label: string; children: ReactNode }) => <div className={c("screen-content")} tabIndex={0} role="group" aria-label={label}>{children}</div>;
const Hero = ({ eyebrow, title, note, children }: { eyebrow: string; title: string; note?: string; children: ReactNode }) => <div className={c("hero")}><p className={c("eyebrow")}>{eyebrow}</p><h4>{title}</h4>{note && <p className={c("hero-note")}>{note}</p>}{children}</div>;

function StartButton({ app, routine, label = "Start", ...rest }: { app: App; routine: Routine; label?: string; kind?: "primary" | "secondary"; cls?: string }) {
  const text = app.data.sessions.some((s) => s.routine === routine.id && !s.done) ? "Resume" : label;
  return <Btn {...rest} aria-label={`${text} ${routine.name}`} onClick={() => app.startRoutine(routine)}>{text}</Btn>;
}
const RoutineRow = ({ app, routine, note = sizeOf(routine), children }: { app: App; routine: Routine; note?: string; children: ReactNode }) => (
  <div className={c("row")}>
    <button type="button" className={c("row-text")} onClick={() => app.open({ screen: "builder", id: routine.id })}><span className={c("row-title")}>{routine.name}</span><span className={c("row-note")}>{note}</span></button>
    {children}
  </div>
);

/* ── Today ── */

function weekWord(d: Data, week: ReturnType<typeof planWeek>) {
  const done = weeks(d)[7].sessions;
  if (!finished(d).length) return "Day one. Let’s go.";
  if (week.planned >= 2 && week.done === week.planned) return "Full week. Every session done.";
  if (!done) return "Fresh week. Ready to restart?";
  if (week.missed) return "Building momentum";
  return done >= 3 ? "Locked in" : done === 2 ? "Strong week" : "Momentum started";
}

function Today({ app }: { app: App }) {
  const { data } = app;
  const [picked, setPicked] = useState(TODAY);
  const routines = activeRoutines(data);
  const week = planWeek(routines, data.sessions);
  const thisWeek = weeks(data)[7].sessions;
  const open = data.sessions.findLast((s) => !s.done && data.routines.some((r) => r.id === s.routine && r.entries.length));
  const planned = routines.filter((r) => r.days.includes(TODAY));
  const due = dueToday(data).filter((r) => r.id !== open?.routine);
  const unscheduled = routines.length > 0 && routines.every((r) => !r.days.length);
  const first = open ? planned.find((r) => r.id === open.routine) : due[0];
  const wide = { kind: "primary", cls: "btn-wide" } as const;
  const choose = () => app.go({ screen: "routines" });

  let hero: ReactNode;
  if (open) {
    const entries = data.routines.find((r) => r.id === open.routine)!.entries;
    const next = entries.findIndex((e) => !open.results.some((r) => r.entry === e.id));
    hero = <Hero eyebrow="Pick up where you left off" title={open.name} note={`${next === -1 ? "Ready to finish" : `Exercise ${next + 1} of ${entries.length}`} · started just now`}><Btn {...wide} onClick={() => app.open({ screen: "session", id: open.id })}>Resume</Btn></Hero>;
  } else if (due.length) hero = <Hero eyebrow="Up next" title={due[0].name} note={sizeOf(due[0])}><StartButton app={app} routine={due[0]} {...wide} /></Hero>;
  else if (planned.length) hero = <Hero eyebrow="Today" title="All done" note="That’s everything you planned today."><Btn cls="btn-wide" onClick={choose}>Practice something else</Btn></Hero>;
  else if (unscheduled) hero = <Hero eyebrow="Today" title="What’ll it be?" note="Pick a routine and go."><Btn {...wide} onClick={choose}>Choose a routine</Btn></Hero>;
  else if (routines.length) hero = <Hero eyebrow="Today" title="Nothing planned" note="Rest up, or get ahead."><Btn cls="btn-wide" onClick={choose}>Choose a routine</Btn></Hero>;
  else {
    hero = (
      <Hero eyebrow="Welcome" title="Let’s set up your practice" note={data.routines.length ? "All your routines are archived." : undefined}>
        <Btn {...wide} onClick={() => app.open({ screen: "pick" })}>Use a starter pack</Btn>
        {data.routines.length ? <Btn cls="btn-wide" onClick={choose}>Restore a routine</Btn> : <Btn cls="btn-wide" onClick={() => app.openSheet((a) => <RoutineForm app={a} />)}>Make my own routine</Btn>}
      </Hero>
    );
  }

  const onDay = routines.filter((r) => r.days.includes(picked) && r !== first);
  const title = picked === TODAY ? (first ? "Also today" : "Today") : DAY_LONG[picked];
  return (
    <>
      <div className={c("top-bar top-bar-root")}>
        <span className={c("mark")}><Logo size={40} half={36} /></span>
        <div className={c("brand")}><Title>MakePerfect</Title><p className={c("brand-note")}>{plural(thisWeek, "session")} this week</p></div>
        <span aria-hidden="true" className={c("icon-btn")}><Icon name="settings" /></span>
      </div>
      <Body label="Today">
        {hero}
        {unscheduled && !app.tipSeen && (
          <div className={c("tip")} role="note"><Icon name="bulb" /><div className={c("tip-body")}>
            <p>Pick days for a routine and it shows up here when it’s time.</p>
            <div className={c("tip-actions")}><Btn kind="quiet" onClick={() => app.openSheet((a) => <RoutineForm app={a} routine={routines[0]} />)}>Pick days</Btn><Btn kind="quiet" onClick={() => app.setTipSeen(true)}>Got it</Btn></div>
          </div></div>
        )}
        {(week.planned > 0 || thisWeek > 0) && routines.length > 0 && (
          <div className={c("card week")} role="group" aria-label="This week">
            <p className={c("eyebrow")}>{weekWord(data, week)}</p>
            {week.planned > 0 && <p className={c("big-line")}><strong>{week.done}</strong> of {plural(week.planned, "planned session")}</p>}
            {week.planned > 0 && <div className={c("bar")}><span style={{ width: `${(week.done / week.planned) * 100}%` }} /></div>}
            {(week.missed > 0 || week.left > 0 || week.extra > 0) && <p className={c("row-note")}>{[week.missed > 0 && `${week.missed} to catch up`, week.left > 0 && `${week.left} still ahead`, week.extra > 0 && `${week.extra} extra`].filter(Boolean).join(" · ")}</p>}
            <div className={c("week-days")}>
              {week.days.map((d, i) => (
                <button key={i} type="button" className={c("week-day", `is-${d.status}`, i === TODAY && "is-today")} aria-pressed={i === picked} onClick={() => setPicked(i)}>
                  <span>{DAYS[i]}</span> <strong>{4 + i}</strong>
                  <span className="sr-only">{[i === TODAY && "today", { done: "done", missed: "to catch up", ahead: "planned", none: "" }[d.status]].filter(Boolean).map((w) => `, ${w}`).join("")}</span>
                  {d.status === "done" ? <Icon name="check" /> : <i aria-hidden="true" />}
                </button>
              ))}
            </div>
          </div>
        )}
        {routines.length > 0 && onDay.length === 0 && picked !== TODAY && <div><SectionHead>{title}</SectionHead><Note>Nothing planned.</Note></div>}
        {onDay.length > 0 && (
          <div>
            <SectionHead>{title}</SectionHead>
            <div className={c("list")}>
              {onDay.map((r) => {
                const status = planWeek([r], data.sessions).days[picked].status;
                return (
                  <RoutineRow key={r.id} app={app} routine={r}>
                    {status === "done" ? <span className={c("done-mark")}><Icon name="check" />Done</span>
                      : status === "none" ? <span className={c("row-side")}>Before you planned it</span>
                      : picked > TODAY ? <span className={c("row-side")}>Planned</span>
                      : <StartButton app={app} routine={r} label={picked < TODAY ? "Catch up" : "Start"} />}
                  </RoutineRow>
                );
              })}
            </div>
          </div>
        )}
      </Body>
    </>
  );
}

/* ── Routines ── */

function Routines({ app }: { app: App }) {
  const { data } = app;
  const routines = activeRoutines(data);
  const archived = data.routines.filter((r) => r.archived);
  const create = () => app.openSheet((a) => <RoutineForm app={a} />);
  return (
    <>
      <div className={c("top-bar top-bar-root")}><Title>Routines</Title><Btn icon="plus" cls="btn-small" aria-label="New routine" onClick={create}>New</Btn></div>
      <div aria-hidden="true" className={c("segments")}><span className={c("segment segment-on")}>Routines</span><span className={c("segment")}>Skill library</span></div>
      <Body label="Routines">
        {routines.length === 0 ? (
          <Empty text={archived.length ? "Every routine is archived. Restore one below, or make a new one." : "No routines yet. A routine is a set of exercises you practice together."}>
            <Btn kind="primary" onClick={create}>Make a routine</Btn>
            <Btn onClick={() => app.open({ screen: "pick" })}>Use a starter pack</Btn>
          </Empty>
        ) : (
          <div className={c("list")}>{routines.map((r) => <RoutineRow key={r.id} app={app} routine={r} note={[daysText(r.days), sizeOf(r)].filter(Boolean).join(" · ")}><StartButton app={app} routine={r} /></RoutineRow>)}</div>
        )}
        {archived.length > 0 && (
          <details className={c("more")}>
            <summary>Archived ({archived.length})<Icon name="down" /></summary>
            <div className={c("list")}>
              {archived.map((r) => (
                <div key={r.id} className={c("row")}>
                  <RowText title={r.name} notes={[plural(data.sessions.filter((s) => s.routine === r.id).length, "past session")]} />
                  <Btn aria-label={`Restore ${r.name}`} onClick={() => { app.setRoutine({ ...r, archived: false }); app.say(`${r.name} restored`); }}>Restore</Btn>
                </div>
              ))}
            </div>
          </details>
        )}
      </Body>
    </>
  );
}

function RoutineForm({ app, routine }: { app: App; routine?: Routine }) {
  const [name, setName] = useState(routine?.name ?? "");
  const [note, setNote] = useState(routine?.note ?? "");
  const [days, setDays] = useState(routine?.days ?? []);
  const [problem, setProblem] = useState("");
  function save() {
    if (!name.trim()) return setProblem("Give it a name.");
    const values = { name: name.trim(), note: note.trim(), days };
    if (routine) {
      // New days count from today, so earlier ones aren't missed.
      app.setRoutine({ ...routine, ...values, since: String(days) === String(routine.days) ? routine.since : TODAY });
      app.closeSheet();
      app.say("Saved");
      return;
    }
    const made: Routine = { id: uid("routine"), since: TODAY, entries: [], ...values };
    app.setData({ ...app.data, routines: [...app.data.routines, made] });
    app.open({ screen: "builder", id: made.id });
  }
  return (
    <Sheet title={routine ? "Edit routine" : "New routine"} onClose={app.closeSheet}>
      <form noValidate onSubmit={(e) => { e.preventDefault(); save(); }}>
        <TextField label="Name" value={name} onChange={setName} placeholder="Morning guitar" />
        <NoteField label="Note (optional)" value={note} onChange={setNote} />
        <div className={c("field")}><p className={c("field-label")}>Practice days (optional)</p><DayPicker days={days} onChange={setDays} /></div>
        {problem && <Problem>{problem}</Problem>}
        <Btn type="submit" kind="primary" cls="btn-wide">{routine ? "Save" : "Make routine"}</Btn>
      </form>
      {routine && (
        <div className={c("stack")}>
          <Btn icon="archive" cls="btn-wide" onClick={() => {
            app.withUndo(`${routine.name} archived. Its history stays.`, { ...app.data, routines: app.data.routines.map((r) => (r.id === routine.id ? { ...r, archived: true } : r)) });
            app.go({ screen: "routines" });
          }}>Archive routine</Btn>
        </div>
      )}
    </Sheet>
  );
}

function Builder({ app, id }: { app: App; id: string }) {
  const routine = app.data.routines.find((r) => r.id === id);
  const [ordering, setOrdering] = useState(false);
  if (!routine) return null;
  const { entries } = routine;
  const pick = () => app.openSheet((a) => <Picker app={a} routineId={id} />);
  const shift = (i: number, by: number) => { const next = [...entries]; next.splice(i + by, 0, ...next.splice(i, 1)); app.setRoutine({ ...routine, entries: next }); };
  return (
    <>
      <Bar title={routine.name} onBack={app.back}><Btn kind="quiet" aria-label="Edit routine" onClick={() => app.openSheet((a) => <RoutineForm app={a} routine={routine} />)}>Edit</Btn></Bar>
      <Body label={routine.name}>
        <p className={c("lead")}>{[daysText(routine.days) || "No days set", entries.length > 0 && sizeOf(routine)].filter(Boolean).join(" · ")}</p>
        {routine.note && <Note>{routine.note}</Note>}
        {entries.length === 0 ? <Empty text="No exercises yet."><Btn kind="primary" icon="plus" onClick={pick}>Add exercises</Btn></Empty> : (
          <>
            <StartButton app={app} routine={routine} kind="primary" cls="btn-wide" />
            <SectionHead action={entries.length > 1 && <Btn kind="quiet" onClick={() => setOrdering(!ordering)}>{ordering ? "Done" : "Reorder"}</Btn>}>Exercises</SectionHead>
            <div className={c("list")}>
              {entries.map((e, i) => (ordering && entries.length > 1 ? (
                <div key={e.id} className={c("row")}>
                  <RowText title={e.ex} notes={[targetText(e.m)]} />
                  <IconBtn icon="up" label={`Move ${e.ex} up`} disabled={i === 0} onClick={() => shift(i, -1)} />
                  <IconBtn icon="move-down" label={`Move ${e.ex} down`} disabled={i === entries.length - 1} onClick={() => shift(i, 1)} />
                </div>
              ) : (
                <button key={e.id} type="button" className={c("row")} onClick={() => app.openSheet((a) => <Targets app={a} routineId={id} entry={e} />)}>
                  <span className={c("row-number")}>{i + 1}</span><RowText title={e.ex} notes={[targetText(e.m)]} /><Icon name="next" />
                </button>
              )))}
            </div>
            <Btn icon="plus" cls="btn-wide btn-add" onClick={pick}>Add exercises</Btn>
          </>
        )}
      </Body>
    </>
  );
}

const five = (ex: string): Entry => ({ id: uid("entry"), ex, m: { time: 300 } });
const labelOf = (x: Exercise) => `${x.subject}, ${x.skill}`;

/** Tick as many as you like. Each starts with a 5 minute timer. */
function Picker({ app, routineId }: { app: App; routineId: string }) {
  const [chosen, setChosen] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const routine = app.data.routines.find((r) => r.id === routineId)!;
  const found = app.data.exercises.filter((x) => `${x.name} ${labelOf(x)}`.toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <Sheet title="Add exercises" onClose={app.closeSheet}>
      {app.data.exercises.length > 0 && <div className={c("search")}><Icon name="search" /><input type="search" aria-label="Search exercises" placeholder="Search exercises" value={search} onChange={(e) => setSearch(e.target.value)} /></div>}
      <Btn icon="plus" cls="btn-wide btn-add" onClick={() => app.openSheet((a) => <ExerciseForm key="new" app={a} routine={routine} chosen={chosen} />)}>New exercise</Btn>
      {found.length > 0 ? (
        <div className={c("list")}>
          {found.map((x) => (
            <label key={x.name} className={c("row pick-row")}>
              <input type="checkbox" checked={chosen.includes(x.name)} onChange={(e) => setChosen(e.target.checked ? [...chosen, x.name] : chosen.filter((n) => n !== x.name))} />
              <RowText title={x.name} notes={[labelOf(x) + (routine.entries.some((e) => e.ex === x.name) ? " · already in this routine" : "")]} />
            </label>
          ))}
        </div>
      ) : <Note>{app.data.exercises.length ? "Nothing matches." : "You have no exercises yet. Make your first one."}</Note>}
      {app.data.exercises.length > 0 && (
        <div className={c("sheet-foot")}>
          <Btn kind="primary" cls="btn-wide" disabled={!chosen.length} onClick={() => {
            app.setRoutine({ ...routine, entries: [...routine.entries, ...chosen.map(five)] });
            app.closeSheet();
            app.say(`${plural(chosen.length, "exercise")} added, 5 minutes each. Tap one to change that.`);
          }}>{chosen.length ? `Add ${plural(chosen.length, "exercise")}` : "Add"}</Btn>
        </div>
      )}
    </Sheet>
  );
}

function ExerciseForm({ app, routine, chosen }: { app: App; routine: Routine; chosen: string[] }) {
  const { exercises } = app.data;
  const skills = [...new Set(exercises.map(labelOf))];
  const subjects = [...new Set(exercises.map((x) => x.subject))];
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [skill, setSkill] = useState(skills[0] ?? "new");
  const [newSkill, setNewSkill] = useState("");
  const [subject, setSubject] = useState(subjects[0] ?? "new");
  const [newSubject, setNewSubject] = useState("");
  const [problem, setProblem] = useState("");
  function save() {
    if (!name.trim()) return setProblem("Give it a name.");
    if (skill === "new" && !newSkill.trim()) return setProblem("Name the new skill.");
    if (skill === "new" && subject === "new" && !newSubject.trim()) return setProblem("Name the new subject.");
    if (exercises.some((x) => x.name === name.trim())) return setProblem("You already have one with that name.");
    const at = exercises.find((x) => labelOf(x) === skill);
    const made: Exercise = { name: name.trim(), note: note.trim(), skill: at?.skill ?? newSkill.trim(), subject: at?.subject ?? (subject === "new" ? newSubject.trim() : subject) };
    app.setData({ ...app.data, exercises: [...exercises, made], routines: app.data.routines.map((r) => (r.id === routine.id ? { ...r, entries: [...r.entries, ...[made.name, ...chosen].map(five)] } : r)) });
    app.closeSheet();
    app.say(`${made.name} added, 5 minutes. Tap it to change that.`);
  }
  return (
    <Sheet title="New exercise" onClose={app.closeSheet}>
      <form noValidate onSubmit={(e) => { e.preventDefault(); save(); }}>
        <TextField label="Name" value={name} onChange={setName} placeholder="C major scale" />
        <NoteField label="Note (optional)" value={note} onChange={setNote} />
        <SelectField label="Skill" value={skill} onChange={setSkill} options={[...skills.map((s): [string, string] => [s, s]), ["new", "New skill"]]} />
        {skill === "new" && (
          <>
            <TextField label="New skill’s name" value={newSkill} onChange={setNewSkill} placeholder="Scales" />
            <SelectField label="Subject" value={subject} onChange={setSubject} options={[...subjects.map((s): [string, string] => [s, s]), ["new", "New subject"]]} />
            {subject === "new" && <TextField label="New subject’s name" value={newSubject} onChange={setNewSubject} placeholder="Guitar" />}
          </>
        )}
        {problem && <Problem>{problem}</Problem>}
        <Btn type="submit" kind="primary" cls="btn-wide">Add exercise</Btn>
      </form>
    </Sheet>
  );
}

const Part = ({ label, on, onChange, children }: { label: string; on: boolean; onChange: (on: boolean) => void; children: ReactNode }) => (
  <div className={c("target")}>
    <label className={c("row")}><span className={c("row-text")}><span className={c("row-title")}>{label}</span></span><span className={c("switch")}><input type="checkbox" role="switch" checked={on} onChange={(e) => onChange(e.target.checked)} /><span className={c("switch-track")} /></span></label>
    {on && <div className={c("target-fields")}>{children}</div>}
  </div>
);
const Radio = ({ name, label, on, onPick }: { name: string; label: string; on: boolean; onPick: () => void }) => <label className={c("radio")}><input type="radio" name={name} checked={on} onChange={onPick} />{label}</label>;
/** What was typed as a whole number, or null. Empty is 0. */
const whole = (v: string) => (/^\d*$/.test(v.trim()) ? Number(v || 0) : null);

/** What to track for one exercise in a routine, and moving or removing it. */
function Targets({ app, routineId, entry }: { app: App; routineId: string; entry: Entry }) {
  const { m } = entry;
  const routine = app.data.routines.find((r) => r.id === routineId)!;
  const [on, setOn] = useState({ time: m.time !== undefined, reps: !!m.reps, sets: !!m.sets, goal: !!m.goal });
  const [min, setMin] = useState(String(Math.floor((m.time ?? 300) / 60)));
  const [sec, setSec] = useState(String((m.time ?? 300) % 60));
  const [up, setUp] = useState(!!m.up);
  const [reps, setReps] = useState(String(m.reps ?? 10));
  const [sets, setSets] = useState(String(m.sets ?? 3));
  const [until, setUntil] = useState(!!m.until);
  const [goal, setGoal] = useState(String(m.goal ?? 10));
  const [problem, setProblem] = useState("");
  const others = activeRoutines(app.data).filter((r) => r.id !== routineId);
  const group = `${entry.id}-${app.run}`;

  function read(): Metrics | null {
    const wrong = (text: string) => { setProblem(text); return null; };
    const a = whole(min), b = whole(sec);
    if (on.time && a === null) return wrong("Use a whole number of minutes.");
    if (on.time && (b === null || b > 59)) return wrong("Seconds go from 0 to 59.");
    if (on.time && !up && a! * 60 + b! === 0) return wrong("A countdown needs some time to count.");
    if (on.reps && !whole(reps)) return wrong("Enter how many reps, 1 or more.");
    if (on.sets && !whole(sets)) return wrong("Enter how many sets, 1 or more.");
    if (on.goal && !whole(goal)) return wrong("Enter how many, 1 or more.");
    return { ...(on.time && { time: a! * 60 + b!, up }), ...(on.reps && { reps: whole(reps)! }), ...(on.sets && { sets: whole(sets)! }), ...(on.goal && { goal: whole(goal)!, until }) };
  }
  const without = { ...routine, entries: routine.entries.filter((e) => e.id !== entry.id) };
  return (
    <Sheet title={entry.ex} onClose={app.closeSheet}>
      <form noValidate onSubmit={(e) => {
        e.preventDefault();
        const next = read();
        if (!next) return;
        app.setRoutine({ ...routine, entries: routine.entries.map((x) => (x.id === entry.id ? { ...x, m: next } : x)) });
        app.closeSheet();
        app.say("Saved");
      }}>
        <p className={c("sheet-note")}>What do you want to track?</p>
        <Part label="Time" on={on.time} onChange={(time) => setOn({ ...on, time })}>
          <div className={c("field-pair")}><NumberField label="Minutes" value={min} onChange={setMin} /><NumberField label="Seconds" value={sec} onChange={setSec} /></div>
          <Radio name={`${group}-mode`} label="Count down" on={!up} onPick={() => setUp(false)} /><Radio name={`${group}-mode`} label="Count up" on={up} onPick={() => setUp(true)} />
        </Part>
        <Part label="Reps" on={on.reps} onChange={(r) => setOn({ ...on, reps: r })}><NumberField label={m.sets ? "Reps in each set" : "Reps"} value={reps} onChange={setReps} /></Part>
        <Part label="Sets" on={on.sets} onChange={(s) => setOn({ ...on, sets: s })}><NumberField label="Sets" value={sets} onChange={setSets} /></Part>
        <Part label="Hits and misses" on={on.goal} onChange={(g) => setOn({ ...on, goal: g })}>
          <Radio name={`${group}-goal`} label="A number of tries" on={!until} onPick={() => setUntil(false)} /><Radio name={`${group}-goal`} label="Until a number of hits" on={until} onPick={() => setUntil(true)} />
          <NumberField label="How many" value={goal} onChange={setGoal} />
        </Part>
        {problem && <Problem>{problem}</Problem>}
        <Btn type="submit" kind="primary" cls="btn-wide">Save</Btn>
      </form>
      <div className={c("stack")}>
        {others.length > 0 && (
          <SelectField label="Move to another routine" value="" options={[["", "Choose a routine"], ...others.map((r): [string, string] => [r.id, r.entries.some((e) => e.ex === entry.ex) ? `${r.name} (already has it)` : r.name])]} onChange={(to) => {
            const next = read();
            if (!next) return;
            app.withUndo(`Moved to ${others.find((r) => r.id === to)!.name}`, { ...app.data, routines: app.data.routines.map((r) => (r.id === routineId ? without : r.id === to ? { ...r, entries: [...r.entries, { ...entry, m: next }] } : r)) });
            app.closeSheet();
          }} />
        )}
        <Btn icon="progress" cls="btn-wide" onClick={() => app.open({ screen: "exercise", id: entry.ex })}>See how it’s going</Btn>
        <Btn icon="close" cls="btn-wide" onClick={() => { app.withUndo(`${entry.ex} removed from this routine`, { ...app.data, routines: app.data.routines.map((r) => (r.id === routineId ? without : r)) }); app.closeSheet(); }}>Remove from routine</Btn>
      </div>
    </Sheet>
  );
}

function ExerciseScreen({ app, id }: { app: App; id: string }) {
  const exercise = app.data.exercises.find((x) => x.name === id);
  const t = trend(app.data, id);
  const inside = activeRoutines(app.data).filter((r) => r.entries.some((e) => e.ex === id));
  const points = t?.points.slice(-10) ?? [];
  const top = Math.max(...points.map((p) => p.value));
  return (
    <>
      <Bar title={id} onBack={app.back} />
      <Body label={id}>
        {exercise && <p className={c("lead")}>{labelOf(exercise)}</p>}
        {exercise?.note && <Note>{exercise.note}</Note>}
        {!t ? <Empty text="No results yet. They show up here after you practice it." /> : t.latest === null ? <Note>Practiced {plural(t.all.length, "time")}, with nothing measured.</Note> : (
          <>
            <div className={c("stat-row")}><Stat value={t.say(t.latest)} label="last time" /><Stat value={t.say(t.best)} label="best" /></div>
            {points.length > 1 && (
              <div className={c("card")}>
                <p className={c("eyebrow")}>Last {points.length} times</p>
                <div className={c("bars")} role="img" aria-label={points.map((p) => `${fullDate(p.day)}: ${t.say(p.value)}`).join(". ")}>{points.map((p, i) => <span key={i} className={c(i === points.length - 1 && "now")} style={{ height: `${Math.max(4, (p.value / top) * 100)}%` }} />)}</div>
                <div className={c("bars-ends")}><span>{shortDate(points[0].day)}</span><span>{shortDate(points[points.length - 1].day)}</span></div>
              </div>
            )}
          </>
        )}
        {inside.length > 0 && <><SectionHead>In your routines</SectionHead><div className={c("list")}>{inside.map((r) => <RoutineRow key={r.id} app={app} routine={r} note={targetText(r.entries.find((e) => e.ex === id)!.m)}><StartButton app={app} routine={r} /></RoutineRow>)}</div></>}
        {t && <><SectionHead>Recent results</SectionHead><div className={c("list")}>{t.all.slice(-5).reverse().map((r) => <LinkRow key={r.session} title={resultText(r.actual) || STATUS[r.status]} note={fullDate(r.day)} onClick={() => app.open({ screen: "detail", id: r.session })} />)}</div></>}
      </Body>
    </>
  );
}

function RankText({ data, subject, linked }: { data: Data; subject: string; linked?: boolean }) {
  const r = rankOf(data, subject);
  return <><Medal rank={r.rank} /><RowText title={linked ? subject : r.rank} notes={[`${linked ? `${r.rank} · ` : ""}${r.count} of ${r.need} sessions to ${r.next}`]}><span className={c("bar")}><span style={{ width: `${r.percent}%`, background: RANK_COLORS[r.next] }} /></span></RowText></>;
}

/** One subject: its rank, the routines that practice it, and how each exercise last went. */
function Subject({ app, id }: { app: App; id: string }) {
  const { data } = app;
  const mine = data.exercises.filter((e) => e.subject === id);
  const has = (name: string) => mine.some((e) => e.name === name);
  const routines = activeRoutines(data).filter((r) => r.entries.some((e) => has(e.ex)));
  const sessions = data.sessions.filter((s) => s.results.some((r) => has(r.ex))).reverse();
  const last = (name: string) => {
    const t = trend(data, name);
    return !t ? "Not practiced yet" : t.latest === null ? `Practiced ${t.all.length === 1 ? "once" : `${t.all.length} times`}` : `Last: ${t.say(t.latest)}${t.points.length > 1 ? ` · best ${t.say(t.best)}` : ""}`;
  };
  return (
    <>
      <Bar title={id} onBack={app.back} />
      <Body label={id}>
        <div className={c("card row")}><RankText data={data} subject={id} /></div>
        {routines.length > 0 && <><SectionHead>Practice it</SectionHead><div className={c("list")}>{routines.map((r) => <RoutineRow key={r.id} app={app} routine={r}><StartButton app={app} routine={r} /></RoutineRow>)}</div></>}
        {[...new Set(mine.map((e) => e.skill))].map((skill) => (
          <Fragment key={skill}>
            <SectionHead>{skill}</SectionHead>
            <div className={c("list")}>{mine.filter((e) => e.skill === skill).map((e) => <LinkRow key={e.name} title={e.name} note={last(e.name)} onClick={() => app.open({ screen: "exercise", id: e.name })} />)}</div>
          </Fragment>
        ))}
        {sessions.length > 0 && <><SectionHead>Recent sessions</SectionHead><div className={c("list")}>{sessions.slice(0, 3).map((s) => <SessionRow key={s.id} app={app} session={s} />)}</div></>}
      </Body>
    </>
  );
}
const LinkRow = ({ title, note, onClick, children }: { title: string; note: string; onClick: () => void; children?: ReactNode }) => <button type="button" className={c("row")} onClick={onClick}><RowText title={title} notes={[note]} />{children}<Icon name="next" /></button>;

/* ── A session ── */

const openAt = (s: Session, entries: Entry[]) => {
  const at = entries.findIndex((e) => e.id === s.at);
  const next = entries.findIndex((e) => !s.results.some((r) => r.entry === e.id));
  return at !== -1 ? at : next !== -1 ? next : entries.length - 1;
};

function SessionScreen({ app, id }: { app: App; id: string }) {
  const session = app.data.sessions.find((s) => s.id === id);
  const entries = app.data.routines.find((r) => r.id === session?.routine)?.entries ?? [];
  const index = session ? openAt(session, entries) : 0;
  const e = entries[index];
  const [move, setMove] = useState<{ turn: Turn; thrown: number | null }>({ turn: null, thrown: null });
  const [opening] = useState(!session?.at && !session?.results.length);
  const name = useRef<HTMLHeadingElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const tapped = useRef(-Infinity);
  const { ticking, setLive, setTicking } = app;

  useEffect(() => {
    if (!ticking || !e) return;
    let shown = ticking.base;
    const t = setInterval(() => {
      // From the time of day, not by counting ticks: a sleeping phone skips those.
      const seconds = ticking.base + Math.floor((Date.now() - ticking.since) / 1000);
      if (seconds === shown) return;
      shown = seconds;
      setLive(id, e.id, (s) => runTo(e.m, s, seconds));
      if (rings(e.m, seconds)) setTicking(null);
    }, 250);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only a new timer or exercise restarts it
  }, [ticking, e?.id, id]);
  useEffect(() => {
    if (!move.turn) return;
    if (body.current) body.current.scrollTop = 0;
    name.current?.focus({ preventScroll: true });
  }, [move]);
  if (!session || !e) return null;

  const { m } = e;
  const exercise = app.data.exercises.find((x) => x.name === e.ex);
  const s = liveOf(session, e.id);
  const set = (change: (s: Live) => Live) => setLive(id, e.id, change);
  const pause = () => setTicking(null);
  const nextAt = index + 1 < entries.length ? index + 1 : entries.findIndex((x, i) => i !== index && !session.results.some((r) => r.entry === x.id));
  const isSaved = session.results.some((r) => r.entry === e.id);

  /** The session as it stands when this exercise is left. Changing one already recorded updates it. */
  const left = () => (isSaved ? record(session, e, index, s) : session);
  const show = (to: Session, at: number, turn: Turn, thrown: number | null = null) => { pause(); app.setSession({ ...to, at: entries[at].id }); setMove({ turn, thrown }); };
  function moveOn(status: Status, when: number) {
    // The second half of a double tap isn't about the exercise that has just appeared.
    if (when - tapped.current < 300) return;
    tapped.current = when;
    const saved = record({ ...session!, live: { ...session!.live, [e.id]: { ...s, status: status === "skipped" ? null : status } } }, e, index, s, status);
    if (nextAt !== -1) return show(saved, nextAt, "deeper", status === "skipped" ? null : index);
    pause();
    if (practiced(saved).length) return app.finish(saved);
    app.setSession(saved);
    end();
  }
  function end() { pause(); app.openSheet((a) => <EndSheet app={a} id={id} entry={e} index={index} />); }

  const hits = hitsIn(s);
  const counter = (label: string, target: number | undefined, value: number, minus: (m: Metrics, s: Live) => Live, plus: (m: Metrics, s: Live) => Live) => (
    <div className={c("card counter")} role="group" aria-label={label}>
      <div className={c("counter-text")}><span className={c("counter-label")}>{label}</span>{target && <span className={c("counter-target")}>of {target}</span>}</div>
      <IconBtn icon="minus" label={`One less: ${label}`} cls="round-btn" onClick={() => set((x) => minus(m, x))} />
      <output className={c("counter-value", !!target && value >= target && "met")}>{value}</output>
      <IconBtn icon="plus" label={`One more: ${label}`} cls="round-btn round-btn-plus" onClick={() => set((x) => plus(m, x))} />
    </div>
  );
  return (
    <>
      <Bar title={session.name} onBack={() => { pause(); app.setSession({ ...left(), at: e.id }); app.say("Session paused. Pick it up from Today."); app.back(); }}><Btn kind="quiet" aria-label="End session" onClick={end}>End</Btn></Bar>
      <div ref={body} className={c("screen-content")} tabIndex={0} role="group" aria-label="Exercise">
        <div className={c("live-head")}>
          <div key={e.id} className={c("live-title", move.turn && `m-${move.turn}`)}>
            <p className={c("eyebrow")}>Exercise {index + 1} of {entries.length}{exercise && ` · ${exercise.skill}`}</p>
            <h4 ref={name} tabIndex={-1} className={c("live-name")}>{e.ex}</h4>
            {exercise?.note && <p className={c("live-desc")}>{exercise.note}</p>}
          </div>
          <SessionTarget results={entries.map((x) => session.results.find((r) => r.entry === x.id))} index={index} thrown={move.thrown} opening={opening} />
        </div>
        {/* The target stays put while the rest comes in, so the dart has something to hit. */}
        <div key={e.id} className={`flex flex-col gap-3 ${c(move.turn && `m-${move.turn}`)}`}>
          {m.time !== undefined && (
            <div className={c("card live-card")} role="group" aria-label="Timer">
              <p className={c("eyebrow")}>{m.time ? `${duration(m.time)}${timedSets(m) ? " each set" : ""}` : "Timer"}</p>
              <div className={c("live-time")} role="timer">{clock(countsDown(m) ? (s.run === 0 && s.total > 0 && !m.sets ? 0 : m.time - s.run) : s.run)}</div>
              {s.total > 0 && <p className={c("live-note")} role="status">{duration(s.total + s.run)} so far</p>}
              <div className={c("btn-row")}>
                <Btn kind="primary" onClick={() => (ticking ? pause() : setTicking({ since: Date.now(), base: s.run }))}>{ticking ? "Pause" : s.run > 0 ? "Resume" : s.total > 0 ? (m.sets ? "Start next set" : "Go again") : "Start"}</Btn>
                <Btn onClick={() => { pause(); set((x) => ({ ...x, run: 0 })); }}>Reset</Btn>
              </div>
            </div>
          )}
          {m.reps && counter(m.sets ? "Reps this set" : "Reps", m.reps, m.sets ? s.reps : s.totalReps, removeRep, addRep)}
          {m.sets && counter("Sets done", m.sets, s.sets, removeSet, addSet)}
          {m.reps && m.sets && <p className={c("live-note")}>{plural(s.totalReps, "rep")} in all</p>}
          {m.goal && (
            <div className={c("card live-card")} role="group" aria-label="Hits and misses">
              <p className={c("eyebrow")}>{m.until ? `Until ${plural(m.goal, "hit")}` : `${m.goal} tries`}</p>
              <div className={c("live-tries")}><TriesTarget hits={hits} last={s.last} /><p className={c("live-score")}><strong>{hits}</strong> hit of {s.last.length} {s.last.length === 1 ? "try" : "tries"}</p></div>
              <div className={c("btn-row")}><Btn icon="check" cls="btn-hit" onClick={() => set((x) => ({ ...x, last: [...x.last, true] }))}>Hit</Btn><Btn icon="close" onClick={() => set((x) => ({ ...x, last: [...x.last, false] }))}>Miss</Btn></div>
              <Btn kind="quiet" disabled={!s.last.length} onClick={() => set((x) => ({ ...x, last: x.last.slice(0, -1) }))}>Undo last</Btn>
            </div>
          )}
          <Chips label="How did it go?" options={[["complete", "Done"], ["partial", "Partial"]] as ["complete" | "partial", string][]} value={s.status} onPick={(v) => set((x) => ({ ...x, status: x.status === v ? null : v }))} />
          <NoteField label="Notes (optional)" value={s.notes} onChange={(notes) => set((x) => ({ ...x, notes }))} />
        </div>
      </div>
      <div className={c("session-footer")}>
        {index > 0 && <IconBtn icon="back" label="Previous exercise" cls="round-btn" onClick={() => show(left(), index - 1, "back")} />}
        <Btn kind="quiet" onClick={(ev) => moveOn("skipped", ev.timeStamp)}>Skip</Btn>
        <Btn kind="primary" cls="btn-main" onClick={(ev) => moveOn(s.status ?? "complete", ev.timeStamp)}>{STATUS[s.status ?? "complete"]}, {nextAt === -1 ? "finish" : "next"}</Btn>
      </div>
    </>
  );
}

function EndSheet({ app, id, entry, index }: { app: App; id: string; entry: Entry; index: number }) {
  const session = app.data.sessions.find((s) => s.id === id);
  if (!session) return null;
  const live = liveOf(session, entry.id);
  const some = entered(live) || practiced(session).length > 0;
  return (
    <Sheet title={some ? "End this session?" : "Nothing done yet"} onClose={app.closeSheet}>
      <p className={c("sheet-note")}>{some ? "Finish now and what you did so far counts." : "A session counts once you’ve practiced something in it."}</p>
      {some && <Btn kind="primary" cls="btn-wide" onClick={() => app.finish(entered(live) ? record(session, entry, index, live) : session)}>Finish now</Btn>}
      <Btn cls="btn-wide" onClick={() => { app.say("Session paused. Pick it up from Today."); app.back(); }}>Keep it for later</Btn>
      <Btn kind="danger" icon="trash" cls="btn-wide" onClick={() => discard(app, id)}>Discard session</Btn>
    </Sheet>
  );
}
function discard(app: App, id: string) {
  app.withUndo("Session discarded", { ...app.data, sessions: app.data.sessions.filter((s) => s.id !== id) });
  app.go({ screen: "home" });
}

function Complete({ app, id }: { app: App; id: string }) {
  const { data, won } = app;
  const session = data.sessions.find((s) => s.id === id);
  if (!session) return null;
  const ranks = won?.id === id ? won.ranks : [];
  const reached = MILESTONES.filter((m) => won?.id === id && won.milestones.includes(m.id));
  const time = secondsIn(session);
  const subject = mainSubject(data, session);
  const rank = subject ? rankOf(data, subject) : null;
  return (
    <>
      <Bar title="Session done" onBack={() => app.go({ screen: "home" })} />
      <Body label="Session done">
        <div className={c("finish")}>
          <Logo size={112} thrown={app.nav.turn !== "back"} />
          <h4 className={c(ranks.length > 0 && "finish-rank")} style={ranks.length ? { color: RANK_COLORS[ranks[0].rank] } : undefined}>{ranks[0]?.rank ?? "Nice work"}</h4>
          {ranks.length > 0 && <p className={c("finish-for")}>Your new rank in {[ranks[0].subject, ...ranks.slice(1).map((r) => `${r.subject} (${r.rank})`)].join(" and ")}</p>}
          <p>{[session.name, time > 0 && duration(time), tally(session.results)].filter(Boolean).join(" · ")}</p>
        </div>
        <div className={c("stat-row")}>
          {rank && <Stat icon={<Medal rank={rank.rank} />} value={`${rank.count} of ${rank.need}`} label={`${subject}, to ${rank.next}`} />}
          <Stat icon={<Icon name="flame" className="icon-lg" />} value={plural(streak(data), "day")} label="in a row" />
        </div>
        {reached.length > 0 && <><SectionHead>{reached.length === 1 ? "Milestone reached" : "Milestones reached"}</SectionHead><div className={c("list")}>{reached.map((m) => <MilestoneRow key={m.id} data={data} milestone={m} reached />)}</div></>}
        <SectionHead>What you did</SectionHead>
        <Results app={app} session={session} />
        <div className={c("stack")}><Btn kind="primary" cls="btn-wide" onClick={() => app.go({ screen: "home" })}>Done</Btn><Btn cls="btn-wide" onClick={() => app.open({ screen: "history" })}>All sessions</Btn></div>
      </Body>
    </>
  );
}

const Results = ({ app, session }: { app: App; session: Session }) => (
  <div className={c("list")}>
    {session.results.map((r) => (
      <div key={r.entry} className={c("row")}>
        <RowText title={r.ex} notes={[[resultText(r.actual), r.status !== "complete" && STATUS[r.status]].filter(Boolean).join(" · ") || STATUS[r.status]]}>
          {r.notes && <span className={c("row-note row-quote")}>{r.notes}</span>}
          {r.edited && <span className={c("row-note")}>Edited {fullDate(TODAY)}</span>}
        </RowText>
        {session.done && <Btn kind="quiet" aria-label={`Edit ${r.ex}`} onClick={() => app.openSheet((a) => <Fix app={a} session={session} result={r} />)}>Edit</Btn>}
      </div>
    ))}
  </div>
);

/** Fixes what was recorded for one exercise in a finished session. */
function Fix({ app, session, result }: { app: App; session: Session; result: Result }) {
  const a = result.actual;
  const m = app.data.routines.find((r) => r.id === session.routine)?.entries.find((e) => e.id === result.entry)?.m ?? {};
  const [status, setStatus] = useState<Status>(result.status);
  const [notes, setNotes] = useState(result.notes ?? "");
  const [v, setV] = useState<Record<string, string>>({
    ...((a.secs !== undefined || m.time !== undefined) && { min: String(Math.floor((a.secs ?? 0) / 60)), sec: String((a.secs ?? 0) % 60) }), ...((a.reps !== undefined || m.reps) && { reps: String(a.reps ?? 0) }),
    ...((a.sets !== undefined || m.sets) && { sets: String(a.sets ?? 0) }), ...((a.tries !== undefined || m.goal) && { hits: String(a.hits ?? 0), tries: String(a.tries ?? 0) }),
  });
  const [problem, setProblem] = useState("");
  const number = (key: string, label: string) => key in v && <NumberField label={label} value={v[key]} onChange={(x) => setV({ ...v, [key]: x })} />;
  function save() {
    const n = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, whole(x)]));
    if (Object.values(n).includes(null)) return setProblem("Use whole numbers, 0 or more.");
    if ("tries" in n && n.hits! > n.tries!) return setProblem("Successes can't be more than attempts.");
    const actual = { ...("min" in n && { secs: n.min! * 60 + n.sec! }), ...("reps" in n && { reps: n.reps! }), ...("sets" in n && { sets: n.sets! }), ...("tries" in n && { hits: n.hits!, tries: n.tries! }) };
    const fixed = { ...session, results: session.results.map((r) => (r.entry === result.entry ? { ...r, status, actual, notes: notes.trim() || undefined, edited: true } : r)) };
    app.setData(unlock({ ...app.data, sessions: app.data.sessions.map((s) => (s.id === session.id ? fixed : s)) }));
    app.closeSheet();
    app.say("Saved");
  }
  return (
    <Sheet title={result.ex} onClose={app.closeSheet}>
      <form noValidate onSubmit={(e) => { e.preventDefault(); save(); }}>
        <Chips label="How did it go?" options={Object.entries(STATUS) as [Status, string][]} value={status} onPick={setStatus} />
        {"min" in v && <div className={c("field-pair")}>{number("min", "Minutes")}{number("sec", "Seconds")}</div>}
        {number("reps", "Reps in all")}
        {number("sets", "Sets")}
        {"tries" in v && <div className={c("field-pair")}>{number("hits", "Hits")}{number("tries", "Tries")}</div>}
        <NoteField label="Notes (optional)" value={notes} onChange={setNotes} />
        {problem && <Problem>{problem}</Problem>}
        <Btn type="submit" kind="primary" cls="btn-wide">Save</Btn>
      </form>
    </Sheet>
  );
}

function Detail({ app, id }: { app: App; id: string }) {
  const s = app.data.sessions.find((x) => x.id === id);
  if (!s) return null;
  const time = secondsIn(s);
  return (
    <>
      <Bar title={s.name} onBack={app.back} />
      <Body label={s.name}>
        <p className={c("lead")}>{[fullDate(s.day), time > 0 && duration(time), s.done ? tally(s.results) : "Not finished"].filter(Boolean).join(" · ")}</p>
        {!s.done && <div className={c("stack")}><Btn kind="primary" cls="btn-wide" onClick={() => app.open({ screen: "session", id })}>Resume</Btn><Btn kind="danger" icon="trash" cls="btn-wide" onClick={() => discard(app, id)}>Discard session</Btn></div>}
        {s.results.length ? <><SectionHead>Exercises</SectionHead><Results app={app} session={s} /></> : <Empty text="Nothing was recorded." />}
      </Body>
    </>
  );
}

/* ── Progress ── */

const MilestoneRow = ({ data, milestone: m, reached }: { data: Data; milestone: Milestone; reached?: boolean }) => {
  const p = reached ? null : m.progress(data);
  return <div className={c("row")}><Icon name={reached ? "trophy" : "lock"} className={reached ? "icon-lg gold" : "icon-lg"} /><RowText title={m.label} notes={[m.note]} />{p && <span className={c("row-side")}>{Math.min(...p)} of {p[1]}</span>}</div>;
};
const SessionRow = ({ app, session: s }: { app: App; session: Session }) => {
  const time = secondsIn(s);
  return <LinkRow title={s.name} note={[ago(s.day), time > 0 && duration(Math.round(time / 60) * 60 || time), plural(practiced(s).length, "exercise")].filter(Boolean).join(" · ")} onClick={() => app.open({ screen: "detail", id: s.id })}>{!s.done && <span className={c("badge")}>Not finished</span>}</LinkRow>;
};

function Progress({ app }: { app: App }) {
  const { data } = app;
  const done = finished(data);
  const bars = weeks(data);
  const top = Math.max(1, ...bars.map((w) => w.sessions));
  const ranks = [...new Set(data.exercises.map((e) => e.subject))].map((subject) => ({ subject, ...rankOf(data, subject) })).sort((a, b) => a.need - a.count - (b.need - b.count));
  const lately = data.exercises.flatMap((e) => { const t = trend(data, e.name); return t && t.latest !== null ? [{ name: e.name, t, latest: t.latest }] : []; }).sort((a, b) => b.t.lastDay - a.t.lastDay).slice(0, 5);
  const locked = MILESTONES.filter((m) => !data.unlocked.includes(m.id));
  const share = (m: Milestone) => { const p = m.progress(data); return p && p[0] < p[1] ? p[0] / p[1] : -1; };
  const next = [...locked].sort((a, b) => share(b) - share(a))[0];
  const later = locked.filter((m) => m !== next);
  return (
    <>
      <div className={c("top-bar top-bar-root")}><Title>Progress</Title></div>
      <Body label="Progress">
        {done.length === 0 ? <Empty text="Finish your first session and your progress starts here."><Btn kind="primary" onClick={() => app.go({ screen: "home" })}>Go to Today</Btn></Empty> : (
          <>
            <div className={c("stat-row")}><Stat value={done.length} label={done.length === 1 ? "session" : "sessions"} /><Stat value={streak(data)} label="day streak" /><Stat value={bars[7].sessions} label="this week" /></div>
            <div className={c("card")}>
              <p className={c("eyebrow")}>Sessions per week</p>
              <div className={c("bars bars-labeled")} role="img" aria-label={bars.map((w) => `Week of ${fullDate(w.start)}: ${w.sessions}`).join(". ")}>{bars.map((w, i) => <span key={i} className={c(i === 7 && "now")} style={{ height: `${w.sessions ? Math.max(6, (w.sessions / top) * 100) : 0}%` }}><b>{w.sessions}</b></span>)}</div>
              <div className={c("bars-ends")}><span>{shortDate(bars[0].start)}</span><span>This week</span></div>
              <p className={c("row-note")}>Best streak {plural(bestStreak(data), "day")} · best week {plural(top, "session")}</p>
            </div>
          </>
        )}
        {ranks.length > 0 && (
          <>
            <SectionHead>Ranks</SectionHead>
            <div className={c("list")}>
              {ranks.map(({ subject }) => <button key={subject} type="button" className={c("row")} onClick={() => app.open({ screen: "subject", id: subject })}><RankText data={data} subject={subject} linked /><Icon name="next" /></button>)}
            </div>
          </>
        )}
        {lately.length > 0 && (
          <>
            <SectionHead>How exercises are going</SectionHead>
            <div className={c("list")}>
              {lately.map(({ name, t, latest }) => (
                <LinkRow key={name} title={name} note={t.say(latest) + (t.points.length > 1 && latest !== t.first ? ` · first time ${t.say(t.first)}` : "")} onClick={() => app.open({ screen: "exercise", id: name })}>
                  {t.points.length > 1 && latest >= t.best && latest > t.first && <span className={c("badge badge-best")}>Best yet</span>}
                </LinkRow>
              ))}
            </div>
          </>
        )}
        <SectionHead>Milestones</SectionHead>
        <div className={c("list")}>{next && <MilestoneRow data={data} milestone={next} />}{MILESTONES.filter((m) => data.unlocked.includes(m.id)).map((m) => <MilestoneRow key={m.id} data={data} milestone={m} reached />)}</div>
        {later.length > 0 && <details className={c("more")}><summary>Still to come ({later.length})<Icon name="down" /></summary><div className={c("list")}>{later.map((m) => <MilestoneRow key={m.id} data={data} milestone={m} />)}</div></details>}
        {data.sessions.length > 0 && <><SectionHead action={<Btn kind="quiet" onClick={() => app.open({ screen: "history" })}>All sessions</Btn>}>Recent sessions</SectionHead><div className={c("list")}>{data.sessions.slice(-3).reverse().map((s) => <SessionRow key={s.id} app={app} session={s} />)}</div></>}
      </Body>
    </>
  );
}

function History({ app }: { app: App }) {
  const [only, setOnly] = useState("");
  const all = [...app.data.sessions].reverse();
  const names = new Map(all.map((s) => [s.routine, s.name]));
  const shown = all.filter((s) => !only || s.routine === only);
  const months = [...new Set(shown.map((s) => monthOf(s.day)))];
  return (
    <>
      <Bar title="All sessions" onBack={app.back} />
      <Body label="All sessions">
        {names.size > 1 && <div className={c("field")}><select aria-label="Show sessions of" value={only} onChange={(e) => setOnly(e.target.value)}><option value="">All routines</option>{[...names].map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></div>}
        <div>{months.map((month) => <div key={month}><SectionHead>{month}</SectionHead><div className={c("list")}>{shown.filter((s) => monthOf(s.day) === month).map((s) => <SessionRow key={s.id} app={app} session={s} />)}</div></div>)}</div>
        <p className={c("section-note centered")} role="status">{shown.length} of {plural(shown.length, "session")}</p>
      </Body>
    </>
  );
}

/* ── Setup ── */

// The app's own starter packs: [skill, exercise, note, minutes].
const PACKS: Record<string, { subject: string; exercises: [string, string, string, number][]; routines: [string, string, string[]][] }> = {
  guitar: {
    subject: "Guitar",
    exercises: [
      ["Fingerpicking", "Travis Picking Pattern", "Thumb alternates bass while fingers pluck melody", 7],
      ["Fingerpicking", "Alternating Bass Line", "Steady alternating thumb bass pattern", 5],
      ["Scales", "C Major Scale", "Two octaves, ascending and descending", 5],
      ["Scales", "Pentatonic Scale", "First position minor pentatonic box", 5],
      ["Chord Transitions", "G to C", "Focus on ring finger anchor point", 5],
      ["Chord Transitions", "Am to F", "Barre chord approach", 5],
      ["Timing", "Metronome Drill", "Play with metronome at varying tempos", 7],
      ["Timing", "Tap to Beat", "Tap subdivisions to a backing track", 5],
    ],
    routines: [
      ["Morning warm-up", "A warm-up to start your day", ["Travis Picking Pattern", "C Major Scale", "G to C"]],
      ["Technique builder", "Focused technique work", ["Pentatonic Scale", "Alternating Bass Line", "Metronome Drill"]],
    ],
  },
  basketball: {
    subject: "Basketball",
    exercises: [
      ["Shooting", "Free Throws", "Standard line, consistent form", 7],
      ["Shooting", "Mid-Range Pull-Up", "15ft elbow shots", 5],
      ["Shooting", "Three Pointers", "5 spots around the arc", 7],
      ["Ball Handling", "Stationary Dribble", "Low dribble, both hands", 5],
      ["Ball Handling", "Figure 8", "Figure-8 pattern through legs", 5],
      ["Ball Handling", "Speed Dribble", "Full-court at max speed", 7],
      ["Conditioning", "Defensive Slides", "Lateral slides in defensive stance", 5],
      ["Conditioning", "Suicide Sprints", "Full-court suicide runs", 7],
      ["Conditioning", "Jump Rope", "Jump rope for footwork and cardio", 5],
    ],
    routines: [
      ["Shooting clinic", "Shooting volume work", ["Free Throws", "Mid-Range Pull-Up", "Three Pointers"]],
      ["Ball handling drill", "Ball control", ["Stationary Dribble", "Figure 8", "Speed Dribble"]],
    ],
  },
  coding: {
    subject: "Coding",
    exercises: [
      ["Data Structures", "Array Problems", "Two-pointer and sliding window patterns", 10],
      ["Data Structures", "Linked List Practice", "Traversal, reversal, and cycle detection", 10],
      ["Data Structures", "Hash Map Drills", "Frequency counting and lookup patterns", 7],
      ["Algorithms", "Sorting Review", "Merge sort, quick sort implementations", 7],
      ["Algorithms", "Binary Search", "Standard and variant binary search problems", 7],
      ["Algorithms", "Recursion Practice", "Tree and divide-and-conquer problems", 10],
      ["Problem Solving", "LeetCode Easy", "Warm-up with easy-difficulty problems", 10],
      ["Problem Solving", "Timed Problem Set", "25-minute timed problem under interview conditions", 10],
      ["Problem Solving", "Code Review", "Review and refactor yesterday's solutions", 7],
    ],
    routines: [
      ["Daily practice", "A daily coding workout", ["Array Problems", "Binary Search", "LeetCode Easy"]],
      ["Interview prep", "An interview simulation", ["Timed Problem Set", "Sorting Review", "Code Review"]],
    ],
  },
  language: {
    subject: "Language",
    exercises: [
      ["Vocabulary", "Flashcard Review", "Anki or physical card review session", 7],
      ["Vocabulary", "Word Association", "Link new words to memory anchors", 5],
      ["Vocabulary", "New Words List", "Study 10 new target words with context", 5],
      ["Grammar", "Sentence Structure", "Build and analyze sentence patterns", 7],
      ["Grammar", "Tense Practice", "Conjugation drills across tenses", 5],
      ["Grammar", "Correction Drills", "Identify and fix grammar errors", 5],
      ["Speaking", "Pronunciation Drill", "Focused phoneme and tone practice", 7],
      ["Speaking", "Shadowing Exercise", "Mirror a native speaker recording", 7],
      ["Speaking", "Free Conversation", "Unscripted speaking practice", 10],
    ],
    routines: [
      ["Daily study", "Daily language practice", ["Flashcard Review", "Sentence Structure", "Pronunciation Drill"]],
      ["Intensive review", "A deep review", ["Tense Practice", "Word Association", "Shadowing Exercise"]],
    ],
  },
  fitness: {
    subject: "Fitness",
    exercises: [
      ["Strength", "Push-Ups", "Standard push-up sets to target", 5],
      ["Strength", "Squats", "Bodyweight squats with full depth", 5],
      ["Strength", "Plank Hold", "Timed plank for core stability", 5],
      ["Cardio", "Jump Rope", "Jump rope intervals for conditioning", 5],
      ["Cardio", "High Knees", "High-knee running in place", 5],
      ["Cardio", "Burpees", "Full burpee sets", 7],
      ["Flexibility", "Hip Flexor Stretch", "Deep lunge hip flexor hold", 5],
      ["Flexibility", "Hamstring Stretch", "Seated and standing hamstring holds", 5],
      ["Flexibility", "Shoulder Mobility", "Arm circles and cross-body stretches", 5],
    ],
    routines: [
      ["Morning routine", "Wake-up movement", ["Push-Ups", "Jump Rope", "Hip Flexor Stretch"]],
      ["Full body workout", "Full-body training", ["Squats", "Burpees", "Plank Hold"]],
    ],
  },
};

/** What a starter pack installs: its exercises, and its routines on every chosen day, starting today. */
export function installPack(key: string, days: number[], since = TODAY): Pick<Data, "exercises" | "routines"> {
  const pack = PACKS[key];
  return {
    exercises: pack.exercises.map(([skill, name, note]) => ({ name, note, skill, subject: pack.subject })),
    routines: pack.routines.map(([name, note, list]) => ({ id: uid("routine"), name, note, days, since, entries: list.map((ex) => ({ id: uid("entry"), ex, m: { time: pack.exercises.find((e) => e[1] === ex)![3] * 60 } })) })),
  };
}

const TILES: [string, IconName, string][] = [["guitar", "music", "Guitar"], ["basketball", "sports", "Basketball"], ["coding", "code", "Coding"], ["language", "study", "Language"], ["fitness", "fitness", "Fitness"], ["own", "own", "Something else"]];
const SetupScreen = ({ app, title, children }: { app: App; title: string; children: ReactNode }) => (
  <div className={c("ob-screen")} tabIndex={0} role="group" aria-label={title}>
    <div className={c("top-bar")}><IconBtn icon="back" label="Back" onClick={app.back} /></div>
    <h4 data-title tabIndex={-1}>{title}</h4>
    {children}
  </div>
);

function Welcome({ app }: { app: App }) {
  return (
    <div className={c("ob-screen ob-hello")}>
      <Logo size={128} half={36} />
      <h4 data-title tabIndex={-1}>MakePerfect</h4>
      <p className={c("lead")}>Pick a skill. Practice a little. Watch it add up.</p>
      <div className={c("ob-actions")}>
        <Btn kind="primary" cls="btn-wide" onClick={() => app.open({ screen: "pick" })}>Get started</Btn>
        <Btn cls="btn-wide" disabled>Import from a file</Btn>
        <Btn kind="quiet" cls="btn-wide" onClick={() => app.go({ screen: "home" })}>Skip setup</Btn>
      </div>
      <div />
    </div>
  );
}

function PickSkill({ app }: { app: App }) {
  return (
    <SetupScreen app={app} title="What do you want to get better at?">
      <div className={c("ob-tiles")}>{TILES.map(([key, icon, text]) => <button key={key} type="button" className={c("ob-tile")} onClick={() => app.open(key === "own" ? { screen: "own" } : { screen: "pack", id: key })}><Icon name={icon} /><span>{text}</span></button>)}</div>
    </SetupScreen>
  );
}

/** Saves what setup made, then starts its first routine or shows Today. */
function finishSetup(app: App, made: Pick<Data, "exercises" | "routines">, startNow: boolean) {
  const next: Data = { ...app.data, exercises: [...app.data.exercises, ...made.exercises.filter((e) => !app.data.exercises.some((x) => x.name === e.name))], routines: [...app.data.routines, ...made.routines] };
  if (startNow) return app.startRoutine(made.routines[0], next, [{ screen: "home" }]);
  app.setData(next);
  app.go({ screen: "home" });
}

function Pack({ app, id }: { app: App; id: string }) {
  const [days, setDays] = useState<number[]>([]);
  const pack = PACKS[id];
  const minutes = (list: string[]) => list.reduce((n, ex) => n + pack.exercises.find((e) => e[1] === ex)![3], 0);
  const has = app.data.exercises.some((e) => e.subject === pack.subject);
  return (
    <SetupScreen app={app} title={`Your ${pack.subject.toLowerCase()} practice`}>
      <Note>{has ? `You already have ${pack.subject}. This adds a second one.` : `Comes with ${pack.exercises.length} exercises. You can change any of it later.`}</Note>
      <div className={c("list")}>{pack.routines.map(([name, , list]) => <div key={name} className={c("row")}><RowText title={name} notes={[list.join(", ")]} /><span className={c("row-side")}>{minutes(list)} min</span></div>)}</div>
      <div className={c("field")}><h4 className={c("field-label")}>Which days?</h4><p className={c("field-hint")}>Each routine goes on every day you pick. Leave it empty to decide later.</p><DayPicker days={days} onChange={setDays} /></div>
      <div className={c("ob-actions")}>
        <Btn kind="primary" cls="btn-wide" onClick={() => finishSetup(app, installPack(id, days), true)}>Start practicing</Btn>
        <Btn cls="btn-wide" onClick={() => finishSetup(app, installPack(id, days), false)}>Save and look around</Btn>
        <Btn kind="quiet" cls="btn-wide" onClick={() => app.open({ screen: "own" })}>Build my own instead</Btn>
      </div>
    </SetupScreen>
  );
}

/** One subject, one exercise and a routine to hold it, from a single form. */
function Own({ app }: { app: App }) {
  const [subject, setSubject] = useState("");
  const [exercise, setExercise] = useState("");
  const [minutes, setMinutes] = useState(5);
  const [days, setDays] = useState<number[]>([]);
  const [problem, setProblem] = useState("");
  function save(startNow: boolean) {
    const name = subject.trim(), ex = exercise.trim();
    if (!name) return setProblem("Name what you want to improve.");
    if (!ex) return setProblem("Name one exercise to start with.");
    finishSetup(app, { exercises: [{ name: ex, note: "", skill: "Basics", subject: name }], routines: [{ id: uid("routine"), name: `${name} practice`, note: "", days, since: TODAY, entries: [{ id: uid("entry"), ex, m: minutes ? { time: minutes * 60 } : {} }] }] }, startNow);
  }
  return (
    <SetupScreen app={app} title="Build your own">
      <TextField label="What do you want to improve?" value={subject} onChange={setSubject} placeholder="Guitar" />
      <TextField label="First exercise" value={exercise} onChange={setExercise} placeholder="C major scale" />
      <Chips label="How long?" options={[[3, "3 min"], [5, "5 min"], [10, "10 min"], [15, "15 min"], [0, "No timer"]]} value={minutes} onPick={setMinutes} />
      <div className={c("field")}><p className={c("field-label")}>Which days? (optional)</p><DayPicker days={days} onChange={setDays} /></div>
      {problem && <Problem>{problem}</Problem>}
      <div className={c("ob-actions")}><Btn kind="primary" cls="btn-wide" onClick={() => save(true)}>Start practicing</Btn><Btn cls="btn-wide" onClick={() => save(false)}>Save and look around</Btn></div>
    </SetupScreen>
  );
}

/* ── Practice already done, for the demos that start part way ── */

const WARMUP: Metrics[] = [{ time: 420 }, { reps: 10, sets: 3 }, { goal: 20 }];
const GUITAR = PACKS.guitar.routines;
const routineFrom = (id: string, [name, note, list]: (typeof GUITAR)[number], days: number[], targets: Metrics[]): Routine => ({ id, name, note, days, since: -60, entries: list.map((ex, i) => ({ id: `${id}-${i}`, ex, m: targets[i] })) });
/** A finished session of a routine, done to its targets. */
export const sessionFrom = (id: string, r: Routine, day: number, own: Actuals = {}): Session => ({
  id, routine: r.id, name: r.name, day, done: true,
  results: r.entries.map(({ id: entry, ex, m }, order) => ({ entry, ex, order, status: "complete", actual: { ...(m.time && { secs: m.time }), ...(m.reps && { reps: m.reps * (m.sets ?? 1), sets: m.sets }), ...(m.goal && { hits: m.goal, tries: m.goal }), ...own[order] } })),
});
type Actuals = Record<number, { reps?: number; hits?: number }>;

/** A guitarist three weeks in: two routines, nine sessions. */
export const GUITARIST: Data = (() => {
  const warmup = routineFrom("warmup", GUITAR[0], [0, 2, 4], WARMUP);
  const technique = routineFrom("technique", GUITAR[1], [1, 3, 5], [{ time: 300 }, { time: 300 }, { time: 420 }]);
  const days: [number, Routine, number?][] = [[-14, warmup, 11], [-13, technique], [-12, warmup, 12], [-7, warmup, 13], [-5, warmup, 14], [-3, warmup, 14], [0, warmup, 15], [2, warmup, 16], [3, technique]];
  return unlock({ exercises: installPack("guitar", []).exercises, routines: [warmup, technique], unlocked: [], sessions: days.map(([day, r, hits], i) => sessionFrom(`g${i}`, r, day, hits ? { 2: { hits } } : {})) });
})();

/** Eight weeks of guitar and fitness, one guitar session short of Bronze. */
export const TWO_SKILLS: Data = (() => {
  const warmup = routineFrom("warmup", GUITAR[0], [0, 2, 4], WARMUP);
  const morning = routineFrom("morning", PACKS.fitness.routines[0], [1, 3], [{ reps: 12, sets: 3 }, { time: 300 }, { time: 300 }]);
  const FIT = [1, 3]; // Tuesday and Thursday
  const perWeek = [[0, 2], [0, 2, 4], [0, 1, 4], [0, 1, 2, 3], [0, 2, 4], [0, 1, 2, 3], [0, 1, 2, 3, 4], [0, 2, 3]];
  const all = perWeek.flatMap((week, i) => week.map((d) => ({ day: (i - 7) * 7 + d, fit: FIT.includes(d) })));
  const nth = (i: number) => all.slice(0, i).filter((s) => s.fit === all[i].fit).length;
  return unlock({
    exercises: [...installPack("guitar", []).exercises, ...installPack("fitness", []).exercises], routines: [warmup, morning], unlocked: [],
    sessions: all.map(({ day, fit }, i) => sessionFrom(`t${i}`, fit ? morning : warmup, day, fit ? { 0: { reps: 24 + Math.floor((nth(i) * 12) / 7) } } : { 2: { hits: 10 + Math.round((nth(i) * 8) / 18) } })),
  });
})();
export const NOTHING: Data = { exercises: [], routines: [], sessions: [], unlocked: [] };
