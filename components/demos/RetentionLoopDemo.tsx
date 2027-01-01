"use client";
import { Caption, EMPTY, FreshPrepPhone, Outside, type FreshPrep } from "./freshPrepKit";

// The Schedule page from Sunday evening into the next week: finish the food, plan, prep, and schedule again.

const SUNDAY = 6;
const START: FreshPrep = {
  ...EMPTY,
  day: SUNDAY,
  hour: 18,
  tip: false,
  ate: [-14, -13, -12, -7, -6, -5, 0, 1, 2, 6],
  batches: [
    { id: "b1", recipe: "protein-plate", made: "Chicken breast · Brown rice · Asparagus", total: 4, left: 1, day: 3 },
    { id: "b2", recipe: "rice-bowl", made: "Japanese BBQ", total: 4, left: 1, day: 3 },
    { id: "b3", recipe: "turkey-bolognese", made: "", total: 6, left: 4, day: -10, frozen: true },
    { id: "b4", recipe: "rice-bowl", made: "Mexican", total: 4, left: 2, day: -12, frozen: true },
    { id: "b5", recipe: "breakfast-burrito", made: "", total: 6, left: 3, day: -5, frozen: true },
  ],
  slots: [
    { id: "s0", day: 0, time: "Dinner", batch: "b2", eaten: true },
    { id: "s1", day: 1, time: "Dinner", batch: "b1", eaten: true },
    { id: "s2", day: 2, time: "Dinner", batch: "b2", eaten: true },
    { id: "s3", day: 6, time: "Breakfast", batch: "b5", eaten: true },
    { id: "s4", day: 6, time: "Lunch", batch: "b1" },
    { id: "s5", day: 6, time: "Dinner", batch: "b2" },
  ],
};

function hint(s: FreshPrep) {
  if (s.day === SUNDAY) return s.slots.some((x) => x.day === SUNDAY && !x.eaten) ? "It's Sunday evening. Mark lunch and dinner as eaten, then go to Monday." : "Everything is eaten. Go to Monday to start the next week.";
  if (s.sessions > START.sessions) return "The new batch is ready. Schedule it and keep the week going.";
  if (s.pending.length) return "Shopping is done. Mark the meal as prepped to see how far it gets you.";
  if (s.plan.length) return "Finish the shopping list to send the meal to Prep.";
  return "It's a new week. The card at the top shows the next step.";
}

export default function RetentionLoopDemo() {
  return (
    <FreshPrepPhone
      label="Demo: the weekly return loop"
      start={START}
      after={(s, set, reset) => (
        <>
          <Caption>{hint(s)}</Caption>
          <div className="flex gap-2">
            <Outside onClick={() => set({ day: s.day + 1, hour: 9, tab: "schedule", view: "daily", open: undefined, undo: undefined, prepped: undefined })}>{s.day === SUNDAY ? "Go to Monday" : "Next day"}</Outside>
            {reset && <Outside onClick={reset}>Start over</Outside>}
          </div>
        </>
      )}
    />
  );
}
