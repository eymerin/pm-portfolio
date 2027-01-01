"use client";
import { Caption, EMPTY, FreshPrepPhone, Outside, type FreshPrep } from "./freshPrepKit";

// The Ready page: what's cooked, how much is left, and what to eat first.

const START: FreshPrep = {
  ...EMPTY,
  tab: "meals",
  batches: [
    { id: "b1", recipe: "rice-bowl", made: "Japanese BBQ", total: 4, left: 3, day: -1 },
    { id: "b2", recipe: "protein-plate", made: "Chicken breast · Brown rice · Asparagus", total: 4, left: 4, day: 1 },
    { id: "b3", recipe: "rice-bowl", made: "Mexican", total: 3, left: 2, day: -12, frozen: true },
    { id: "b4", recipe: "breakfast-burrito", made: "", total: 6, left: 5, day: -2 },
  ],
  slots: [{ id: "s1", day: 2, time: "Lunch", batch: "b1" }, { id: "s2", day: 3, time: "Dinner", batch: "b2" }],
};

export default function FreshnessInventoryDemo() {
  return (
    <FreshPrepPhone
      label="Demo: know what's ready"
      start={START}
      after={(s, set, reset) => (
        <>
          <Caption>The most urgent meal comes first. Clear it out, schedule one, or see what a day does to the dates.</Caption>
          <div className="flex gap-2">
            <Outside onClick={() => set({ day: s.day + 1, open: undefined, undo: undefined })}>Next day</Outside>
            {reset && <Outside onClick={reset}>Start over</Outside>}
          </div>
        </>
      )}
    />
  );
}
