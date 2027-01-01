"use client";
import { Caption, EMPTY, FreshPrepPhone, Outside, type FreshPrep } from "./freshPrepKit";

// Plan, Shopping List and Prep. Every pick made in the plan is still open when it's time to log what was cooked.

const START: FreshPrep = {
  ...EMPTY,
  tab: "plan",
  ate: [-7, -6, -5, -4, 0, 1],
  plan: [{ id: "e1", recipe: "rice-bowl", servings: 4, picks: {} }, { id: "e2", recipe: "protein-plate", servings: 5, picks: {} }],
  batches: [{ id: "b1", recipe: "turkey-bolognese", made: "", total: 6, left: 3, day: -10, frozen: true }],
};

function hint(s: FreshPrep) {
  const open = [...s.plan, ...s.pending].some((e) => Object.values(e.picks).some((p) => p.length > 1));
  if (s.pending.length) return s.tab === "prep" ? (open ? "Now it's cooked. Say which one you used, then mark it as prepped." : "Cooked it? Mark it as prepped.") : "Open Prep to log what you cooked.";
  if (s.sessions > START.sessions) return "Logged as what you really made. See it in Ready.";
  if (s.tab === "plan" && s.planTab === "shopping") return "The list covers everything you picked. Finish shopping when you're ready.";
  return open ? "Both stay open for now. Next, open the Shopping List." : "Pick a Rice Bowl variant. Then pick two proteins for the Protein Plate, a carb and a vegetable.";
}

export default function RecipeVariantDemo() {
  return (
    <FreshPrepPhone
      label="Demo: plan with options, decide at prep time"
      start={START}
      after={(s, _, reset) => (
        <>
          <Caption>{hint(s)}</Caption>
          {reset && <div className="flex"><Outside onClick={reset}>Start over</Outside></div>}
        </>
      )}
    />
  );
}
