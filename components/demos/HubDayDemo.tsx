"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { Bar, Button, Cap, Card, cardStyle, display, Field, goTo, Header, Hero, Icon, muted, NAMES, num, Opening, Outside, OutsideLabel, Page, parseKcal, Phone, plural, Row, ruled, small, Tabs, Tile, tuck, useToast, type IconName, type Source } from "./hubKit";

// The app's Today page (hub: screens/Today.tsx, components/CalorieCard.tsx), with its list and "next" rule (hub:
// lib/today.ts). Meals have no clock time, so they only take a place in the day. A habit that also reminds in Brobot
// is one thing, shown once.

type App = Exclude<Source, "hub">;
type Item = { id: string; name: string; app: Source; icon: IconName; at?: string; order: number; note: string; start: string; act?: string; kcal?: number; alsoIn?: App };
const mins = (at: string) => Number(at.slice(0, 2)) * 60 + Number(at.slice(3));
const clock = (at: string) => `${Number(at.slice(0, 2)) % 12 || 12}:${at.slice(3)} ${Number(at.slice(0, 2)) < 12 ? "AM" : "PM"}`;
const ANY = 24 * 60;
const ITEMS: Item[] = [
  { id: "lunchbox", name: "Pack lunch", app: "brobot", icon: "bell", at: "07:30", order: mins("07:30"), note: "", start: "Open Brobot", act: "Mark it done" },
  { id: "oats", name: "Berry overnight oats", app: "freshprep", icon: "bowl", order: mins("08:00"), note: "Breakfast, 360 cal", start: "Open FreshPrep", act: "Mark it eaten", kcal: 360 },
  { id: "chili", name: "Turkey chili", app: "freshprep", icon: "bowl", order: mins("12:30"), note: "Lunch, 420 cal", start: "Open FreshPrep", act: "Mark it eaten", kcal: 420 },
  { id: "push", name: "Push day", app: "brobot", icon: "gym", at: "17:30", order: mins("17:30"), note: "30 min", start: "Start in Brobot", act: "Finish the workout" },
  { id: "orzo", name: "Lemon chicken orzo", app: "freshprep", icon: "bowl", order: mins("18:30"), note: "Dinner, 410 cal", start: "Open FreshPrep", act: "Mark it eaten", kcal: 410 },
  { id: "read", name: "Read 10 pages", app: "hub", icon: "habit", at: "21:00", order: mins("21:00"), note: "", start: "Mark it done", alsoIn: "brobot" },
  { id: "stretch", name: "Stretch", app: "hub", icon: "habit", order: ANY, note: "Any time", start: "Mark it done" },
  { id: "scales", name: "Guitar scales", app: "makeperfect", icon: "target", order: ANY + 1, note: "Any time", start: "Practice in MakePerfect", act: "Finish the session" },
  { id: "weight", name: "Log your weight", app: "hub", icon: "weight", order: ANY + 2, note: "Any time", start: "Log it" },
];
/** Each time of day, and what's done by then. */
const TIMES: Record<string, string[]> = { "07:15": [], "12:10": ["lunchbox", "oats"], "16:40": ["lunchbox", "oats", "chili"], "21:05": ["lunchbox", "oats", "chili", "orzo"] };
const SOURCES: App[] = ["brobot", "freshprep", "makeperfect"];
const GOAL = 2200;
const STILL_NEXT = 30;
const POP_MS = 900; // a tick stays put long enough to be seen

/** The first timed thing still to come, then the latest one missed, then the first thing left. */
function nextOf(items: Item[], now: number): Item | undefined {
  const timed = items.filter((i) => i.at);
  return timed.find((i) => mins(i.at!) >= now - STILL_NEXT) ?? timed.at(-1) ?? items[0];
}

export default function HubDayDemo() {
  const [time, setTime] = useState("16:40");
  const [on, setOn] = useState<App[]>(SOURCES);
  const [done, setDone] = useState(TIMES["16:40"]);
  const [ticked, setTicked] = useState<string[]>([]); // just now, so still in place
  const [beat, setBeat] = useState(0);
  const [weighed, setWeighed] = useState("");
  const [logging, setLogging] = useState(false);
  const [opened, setOpened] = useState<Item | null>(null);
  const [showDone, setShowDone] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const finish = useRef<HTMLButtonElement>(null);
  const toast = useToast();

  const items = ITEMS.filter((i) => i.app === "hub" || on.includes(i.app))
    .map((i) => (i.alsoIn && !on.includes(i.alsoIn) ? { ...i, at: undefined, order: ANY, note: "Any time" } : i.id === "weight" && done.includes("weight") ? { ...i, name: "Weight logged", note: weighed } : i))
    .sort((a, b) => a.order - b.order);
  const left = items.filter((i) => !done.includes(i.id));
  const next = nextOf(left, mins(time));
  const rest = items.filter((i) => (!done.includes(i.id) && i.id !== next?.id) || ticked.includes(i.id));
  const past = items.filter((i) => done.includes(i.id) && !ticked.includes(i.id));
  const noteOf = (i: Item) => [i.at && clock(i.at), i.note].filter(Boolean).join(", ");

  useEffect(() => {
    if (opened) goTo(finish.current);
  }, [opened]);

  const add = (id: string) => setDone((d) => [...d.filter((x) => x !== id), id]);
  const drop = (id: string) => setDone((d) => d.filter((x) => x !== id));
  function tick(i: Item) {
    if (done.includes(i.id)) {
      setTicked((t) => t.filter((x) => x !== i.id));
      return drop(i.id);
    }
    const settle = () => setTicked((t) => t.filter((x) => x !== i.id));
    let undone = false;
    add(i.id);
    setBeat((b) => b + 1);
    setTicked((t) => [...t, i.id]);
    setTimeout(async () => {
      if (undone) return;
      await tuck(list.current?.querySelector<HTMLElement>(`[data-item="${i.id}"]`));
      flushSync(settle); // before the next frame, or the folded row would flash back
    }, POP_MS);
    toast.show(`${i.name} done`, () => { undone = true; drop(i.id); settle(); });
  }
  function weigh(text: string) {
    setWeighed(text);
    add("weight");
    setLogging(false);
    toast.show(`Logged ${text}`, () => drop("weight"));
  }
  function back(finished: boolean) {
    if (finished && opened) add(opened.id);
    setOpened(null);
    requestAnimationFrame(() => phone.current?.querySelector<HTMLElement>(".hbd-page")?.focus({ preventScroll: true }));
  }
  const press = (i: Item) => (i.app !== "hub" ? setOpened(i) : i.id === "weight" ? setLogging(true) : tick(i));

  const line = (i: Item) => {
    const isDone = done.includes(i.id);
    if (i.icon === "habit") return <TickRow key={i.id} id={i.id} name={i.name} note={noteOf(i)} on={isDone} onClick={() => tick(i)} />;
    if (i.id === "weight" && logging && !isDone) return <li key={i.id} className={ruled}><WeightEntry onLog={weigh} onCancel={() => setLogging(false)} /></li>;
    return (
      <Row key={i.id} lead={<Tile source={i.app} icon={i.icon} />} title={i.name} note={`${noteOf(i)}${i.app === "hub" ? "" : ` · ${NAMES[i.app]}`}`}
        right={isDone && i.app !== "hub" && <span className="text-[#70b8ff]"><Icon name="check" size={20} /><span className="sr-only">Done</span></span>} chevron onClick={isDone ? undefined : () => press(i)} />
    );
  };

  return (
    <Phone
      label="Demo: one day from four places"
      before={
        <div className="min-h-[152px]">
          {opened && opened.app !== "hub" ? (
            <>
              <p role="status" className="mb-3 text-sm leading-snug text-site-secondary"><strong className="text-site-ink">{opened.name} opens in {NAMES[opened.app]}.</strong> That&apos;s where it gets done. {NAMES[opened.app]} tells the Hub, and the Hub ticks it off by itself.</p>
              <div className="flex gap-2">
                <Outside main ref={finish} onClick={() => back(true)}>{opened.act}</Outside>
                <Outside onClick={() => back(false)}>Back to the Hub</Outside>
              </div>
            </>
          ) : (
            <>
              <OutsideLabel>Time of day</OutsideLabel>
              <div role="group" aria-label="Time of day" className="mb-3 grid grid-cols-2 gap-2 min-[380px]:grid-cols-4">
                {Object.keys(TIMES).map((t) => <Outside key={t} className="whitespace-nowrap" pressed={t === time} onClick={() => { setTime(t); setDone([...TIMES[t], ...(done.includes("weight") ? ["weight"] : [])]); setTicked([]); }}>{clock(t)}</Outside>)}
              </div>
              <OutsideLabel>Apps that share with the Hub</OutsideLabel>
              <div role="group" aria-label="Apps that share with the Hub" className="flex flex-wrap gap-2">
                {SOURCES.map((a) => <Outside key={a} pressed={on.includes(a)} onClick={() => setOn(on.includes(a) ? on.filter((x) => x !== a) : [...on, a])}>{NAMES[a]}</Outside>)}
              </div>
            </>
          )}
        </div>
      }
      after={<p className="text-sm leading-snug text-site-secondary">Read 10 pages is a Hub habit and a Brobot reminder. It&apos;s one thing to do, so it&apos;s listed once.</p>}
    >
      {opened && opened.app !== "hub" ? <Opening app={opened.app} /> : (
        <div ref={phone} className="contents">
          <Header title="Hub" day="Wed, Nov 18" beat={beat} />
          <Page label="Today">
            <div className="space-y-3">
              {next ? (
                <Hero key={next.id} source={next.app} className={beat ? "hbd-deeper" : ""}>
                  <div className="flex items-center gap-3">
                    <div className="min-w-0 flex-1">
                      <Cap>Next</Cap>
                      <h5 className={`mt-1 break-words text-[32px] leading-[34px] tracking-[-0.025em] ${display}`}>{next.name}</h5>
                      <p className={`mt-1 ${muted}`}>{noteOf(next)}{next.app !== "hub" && ` · ${NAMES[next.app]}`}</p>
                    </div>
                    <Tile source={next.app} icon={next.icon} />
                  </div>
                  {next.id === "weight" && logging ? <WeightEntry onLog={weigh} onCancel={() => setLogging(false)} /> : <Button source={next.app} className="mt-4" onClick={() => press(next)}>{next.start}</Button>}
                </Hero>
              ) : ticked.length === 0 && (
                <Hero>
                  <div className="flex items-center gap-4">
                    <span className="hbd-land grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#70b8ff] text-[#10120e]"><Icon name="check" size={30} /></span>
                    <div><h5 className={`text-[24px] leading-[26.4px] ${display}`}>That’s everything for today</h5><p className={`mt-1 ${muted}`}>Nicely done. Enjoy the rest of it.</p></div>
                  </div>
                </Hero>
              )}

              <Calories meals={past.reduce((n, i) => n + (i.kcal ?? 0), 0)} toast={toast.show} />

              {rest.length > 0 && (
                <Card title={next && left.length > 1 ? `${left.length - 1} more today` : "Today"} className="px-4 pb-1 pt-4"><ul ref={list} className="mt-1">{rest.map(line)}</ul></Card>
              )}
              {past.length > 0 && (
                <Card className="px-4">
                  <button type="button" aria-expanded={showDone} onClick={() => setShowDone(!showDone)} className="flex min-h-[56px] w-full items-center gap-3 text-left">
                    <span key={past.length} className={`grid h-7 w-7 place-items-center rounded-full bg-[#0d2847] text-[#c2e6ff] ${beat ? "hbd-land" : ""}`}><Icon name="check" size={16} /></span>
                    <span className="flex-1">{past.length} done today</span>
                    <Icon name="down" className={`${muted} ${showDone ? "rotate-180" : ""}`} />
                  </button>
                  {showDone && <ul className="border-t border-[#363a3f] pb-1">{past.map(line)}</ul>}
                </Card>
              )}
            </div>
          </Page>
          <Tabs at="Today" />
          {toast.view}
        </div>
      )}
    </Phone>
  );
}

function TickRow({ id, name, note, on, onClick }: { id: string; name: string; note: string; on: boolean; onClick: () => void }) {
  return (
    <li data-item={id} className={ruled}>
      <button type="button" role="checkbox" aria-checked={on} onClick={onClick} className="flex min-h-[56px] w-full items-center gap-3 py-1.5 text-left">
        <span className="grid w-[38px] shrink-0 place-items-center">
          <span aria-hidden="true" className={`grid h-7 w-7 place-items-center rounded-full border-2 ${on ? "hbd-land border-[#70b8ff] bg-[#70b8ff] text-[#10120e]" : "border-[#696e77]"}`}>{on && <Icon name="check" size={16} width={3.4} />}</span>
        </span>
        <span className={`min-w-0 flex-1 break-words ${on ? muted : ""}`}>{name}<span className={`block ${small} ${muted}`}>{note}</span></span>
      </button>
    </li>
  );
}

function WeightEntry({ onLog, onCancel }: { onLog: (text: string) => void; onCancel: () => void }) {
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  function submit(e: FormEvent) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return setError("Enter your weight");
    if (!/^\d{1,3}(\.\d{1,2})?$/.test(t)) return setError("Use a number like 182.4");
    if (Number(t) < 44 || Number(t) > 882) return setError("Enter a weight between 44 and 882 lb");
    onLog(`${Number(t).toFixed(1)} lb`);
  }
  return (
    <form onSubmit={submit} noValidate aria-label="Log your weight" className="space-y-3 py-2">
      <Field label="Weight" unit="lb" autoFocus inputMode="decimal" enterKeyHint="done" value={text} error={error} onChange={(e) => { setText(e.target.value); setError(null); }} />
      <div className="flex gap-2"><Button type="submit">Log</Button><Button kind="plain" compact onClick={onCancel}>Cancel</Button></div>
    </form>
  );
}

/** Calories so far, and a quick way to add food FreshPrep doesn't know about. */
function Calories({ meals, toast }: { meals: number; toast: (text: string, undo?: () => void) => void }) {
  const [added, setAdded] = useState<{ id: number; kcal: number; name: string }[]>([]);
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  const [kcal, setKcal] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const eaten = meals + added.reduce((n, f) => n + f.kcal, 0);
  const left = GOAL - eaten;
  const close = () => { setOpen(false); setKcal(""); setName(""); setError(null); };
  const remove = (id: number) => setAdded((all) => all.filter((f) => f.id !== id));
  function submit(e: FormEvent) {
    e.preventDefault();
    const parsed = parseKcal(kcal, 1);
    if ("error" in parsed) return setError(parsed.error);
    const food = { id: (added.at(-1)?.id ?? 0) + 1, kcal: parsed.kcal, name: name.trim() };
    setAdded([...added, food]);
    toast(`Added ${num(food.kcal)} cal`, () => remove(food.id));
    close();
  }
  return (
    <div role="group" aria-label="Calories" className={`${cardStyle} p-4`}>
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <Cap>{left >= 0 ? "Calories left" : "Calories today"}</Cap>
          <p className="mt-0.5"><span className={`text-[38px] leading-[40px] tracking-[-0.025em] tabular-nums ${display}`}>{num(Math.abs(left))}</span> <span className={muted}>{left >= 0 ? `of ${num(GOAL)}` : "over"}</span></p>
        </div>
        {!open && <button type="button" aria-label="Add calories" onClick={() => setOpen(true)} className="grid h-[52px] w-[52px] shrink-0 place-items-center !rounded-[16px] bg-[#0d2847] text-[#70b8ff]"><Icon name="plus" /></button>}
      </div>
      <Bar value={eaten / GOAL} tone={left >= 0 ? "bg-[#70b8ff]" : "bg-[#c2e6ff]"} className="mt-3" />
      <div className={`mt-2 ${small} ${muted}`}><p className={left < 0 ? "" : "sr-only"}>{num(eaten)} of {num(GOAL)} eaten</p></div>
      {open && (
        <form onSubmit={submit} noValidate aria-label="Add calories" className="mt-3 space-y-3">
          <div className="flex gap-3">
            <Field label="Calories" autoFocus inputMode="numeric" value={kcal} error={error} onChange={(e) => { setKcal(e.target.value); setError(null); }} className="w-28 shrink-0" />
            <Field label={<>What it was <span className={`font-normal ${muted}`}>(optional)</span></>} maxLength={60} enterKeyHint="done" value={name} onChange={(e) => setName(e.target.value)} className="min-w-0 flex-1" />
          </div>
          <div className="flex gap-2"><Button type="submit">Add</Button><Button kind="plain" compact onClick={close}>Cancel</Button></div>
        </form>
      )}
      {added.length > 0 && (
        <div className="-mb-2 mt-1">
          <button type="button" aria-expanded={show} onClick={() => setShow(!show)} className={`flex min-h-[48px] w-full items-center justify-between text-left ${small} ${muted}`}>{plural(added.length, "food")} added here<Icon name="down" size={20} className={show ? "rotate-180" : ""} /></button>
          {show && (
            <ul className="border-t border-[#363a3f]">
              {added.map((f) => (
                <li key={f.id} className="flex items-center gap-2">
                  <span className="min-w-0 flex-1 break-words">{f.name || "Added by hand"}</span><span className={`${small} ${muted}`}>{num(f.kcal)} cal</span>
                  <button type="button" aria-label={`Remove ${f.name || `${num(f.kcal)} calories`}`} onClick={() => { remove(f.id); toast(`Removed ${f.name || `${num(f.kcal)} calories`}`, () => setAdded((all) => [...all, f])); }} className={`-mr-3 grid h-12 w-12 shrink-0 place-items-center ${muted}`}><Icon name="close" /></button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
