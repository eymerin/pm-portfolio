"use client";
import { useRef, useState, type FormEvent } from "react";
import { Button, Card, cardStyle, Field, Header, muted, Outside, OutsideLabel, Page, Phone, Row, Tabs } from "./hubKit";

// The app's Your data page (hub: screens/Settings.tsx, DataScreen, and lib/export.ts). What deleting covers comes from
// delete_my_data (hub: supabase/migrations): the Hub's copy goes, and each app keeps its own history.

const SAMPLE = ["Workout: Push day, done", "Meal: Turkey chili, 420 cal, eaten", "Practice: Guitar scales, 25 min", "Habit: Read for 20 minutes, done"];
const NEW_MEAL = "Meal: Lemon chicken orzo, 510 cal, eaten";
const FILES = {
  json: { name: "hub-export.json", done: "Backup saved." },
  csv: { name: "hub-export.csv", done: "Spreadsheet saved." },
};

export default function HubDataDemo() {
  const [held, setHeld] = useState(SAMPLE);
  const [meals, setMeals] = useState(["Turkey chili"]);
  const [file, setFile] = useState<{ kind: keyof typeof FILES; lines: string[] } | null>(null);
  const [message, setMessage] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [typed, setTyped] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const sure = typed.trim().toUpperCase() === "DELETE";
  const ate = meals.length > 1;

  function save(kind: keyof typeof FILES) {
    setFile({ kind, lines: held });
    setMessage(FILES[kind].done);
  }
  function ask() {
    setConfirming(true);
    setMessage("");
    requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
  }
  function close(said = "") {
    setConfirming(false);
    setTyped("");
    setMessage(said);
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  }
  function erase(e: FormEvent) {
    e.preventDefault();
    if (!sure) return;
    setHeld([]);
    close("Everything was deleted.");
  }
  function reset() {
    setHeld(SAMPLE);
    setMeals(["Turkey chili"]);
    setFile(null);
    setMessage("");
    setConfirming(false);
    setTyped("");
  }

  return (
    <Phone
      label="Demo: take your data or delete it"
      after={
        <>
          <div className="mb-3 flex gap-2">
            <Outside disabled={ate} onClick={() => { setMeals([...meals, "Lemon chicken orzo"]); setHeld([...held, NEW_MEAL]); }}>Eat another meal in FreshPrep</Outside>
            <Outside onClick={reset}>Start over</Outside>
          </div>
          <div aria-live="polite" className="grid grid-cols-1 gap-3 text-sm leading-relaxed text-site-secondary">
            <div>
              <OutsideLabel>What the Hub holds</OutsideLabel>
              <ul>{held.length ? held.map((h) => <li key={h}>{h}</li>) : <li>Nothing. It&apos;s gone from the server and this phone.</li>}</ul>
            </div>
            <div>
              <OutsideLabel>What FreshPrep holds</OutsideLabel>
              <ul>{meals.map((m) => <li key={m}>{m}, eaten</li>)}</ul>
            </div>
            {file && (
              <div>
                <OutsideLabel>In the file you saved, {FILES[file.kind].name}</OutsideLabel>
                <p>{file.lines.length === 0 ? "No records." : file.kind === "json" ? `All ${file.lines.length} records, each in full.` : `One row for today, adding up ${file.lines.length} records.`}</p>
              </div>
            )}
          </div>
        </>
      }
    >
      <Header title="Your data" inner />
      <Page label="Your data">
        <div className="space-y-3">
          <Card className="px-4 py-1">
            <ul>
              <Row title="Full backup" note="Every record, as a JSON file" right={<Button compact kind="plain" aria-label="Save a full backup" onClick={() => save("json")}>Save</Button>} />
              <Row title="Spreadsheet" note="One row per day, as a CSV file" right={<Button compact kind="plain" aria-label="Save a spreadsheet" onClick={() => save("csv")}>Save</Button>} />
            </ul>
          </Card>
          <p role="status" className={message ? muted : "sr-only"}>{message}</p>
          {confirming ? (
            <form className={`${cardStyle} space-y-4 p-4`} onSubmit={erase}>
              <p>This deletes every weigh-in, habit, goal and app record in your Hub account and on this device. It can&rsquo;t be undone. Your apps keep their own history and can still send new activity.</p>
              <Field ref={input} label="Type DELETE to confirm" value={typed} onChange={(e) => setTyped(e.target.value)} autoCapitalize="characters" />
              <div className="flex flex-wrap gap-2">
                <Button type="submit" kind="danger" compact disabled={!sure} className="disabled:opacity-50">Delete everything</Button>
                <Button compact kind="plain" onClick={() => close()}>Cancel</Button>
              </div>
            </form>
          ) : (
            <button ref={opener} type="button" onClick={ask} className="min-h-[48px] font-semibold text-[#ff9592]">Delete all data…</button>
          )}
        </div>
      </Page>
      <Tabs />
    </Phone>
  );
}
