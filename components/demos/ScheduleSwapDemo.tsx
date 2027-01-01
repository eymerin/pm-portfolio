"use client";
import { Caption, EMPTY, FreshPrepPhone, Outside, type FreshPrep } from "./freshPrepKit";

// The Schedule page. Every slot is filled from food that's already cooked.

const START: FreshPrep = {
  ...EMPTY,
  target: 12,
  ate: [-7, -6, -5, -4, 0, 0, 1, 2],
  batches: [
    { id: "b1", recipe: "rice-bowl", made: "Japanese BBQ", total: 4, left: 3, day: -1 },
    { id: "b2", recipe: "protein-plate", made: "Chicken breast · Brown rice · Asparagus", total: 4, left: 4, day: 1 },
    { id: "b3", recipe: "rice-bowl", made: "Mexican", total: 3, left: 2, day: -12, frozen: true },
    { id: "b4", recipe: "breakfast-burrito", made: "", total: 6, left: 3, day: 0 },
  ],
  slots: [
    { id: "s0", day: 0, time: "Breakfast", batch: "b4", eaten: true },
    { id: "s1", day: 0, time: "Dinner", batch: "b3", eaten: true },
    { id: "s2", day: 1, time: "Breakfast", batch: "b4", eaten: true },
    { id: "s3", day: 2, time: "Breakfast", batch: "b4", eaten: true },
    { id: "s4", day: 2, time: "Lunch", batch: "b1" },
    { id: "s5", day: 3, time: "Breakfast", batch: "b4" },
    { id: "s6", day: 3, time: "Lunch", batch: "b2" },
    { id: "s7", day: 4, time: "Dinner", batch: "b2" },
  ],
};

export default function ScheduleSwapDemo() {
  return (
    <FreshPrepPhone
      label="Demo: schedule from what's cooked"
      start={START}
      after={(_, __, reset) => (
        <>
          <Caption>Swap today&apos;s lunch, or assign dinner. You can only choose food that&apos;s cooked and has servings left.</Caption>
          {reset && <div className="flex"><Outside onClick={reset}>Start over</Outside></div>}
        </>
      )}
    />
  );
}
