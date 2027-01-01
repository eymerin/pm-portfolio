"use client";
import { Bricolage_Grotesque } from "next/font/google";
import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";

// The FreshPrep app's phone screens, for its demos: the same layout, sizes, words and rules as the app
// (FreshPrep: src/components and src/store). When the app changes, change these to match. Everything is
// scripted and lives in one object, so each demo is the same app opened on a different day.
// Small white text on the app's green is 3.0:1, so the greens and the dark-mode slate are a shade deeper here.

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: "800", variable: "--font-fpk", preload: false });
const display = "[font-family:var(--font-fpk),ui-sans-serif,system-ui,sans-serif] font-extrabold";

const CSS = `
  .fpk { --c-fpa-accent: 25 136 44; --fp-green: 22 120 39; --fp-slate: 52 80 100; --fp-slate-text: 52 80 100; container-type: inline-size;
    font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" }
  .fpk :focus-visible, .fpk:focus-visible { outline: 2px solid rgb(var(--fp-green)); outline-offset: 2px }
  .fpk-scroll:focus-visible { outline-offset: -3px }
  .fpk-nav :focus-visible { outline-color: #fff; outline-offset: -4px }
  .fpk-scroll { scrollbar-width: none }
  .fpk-scroll::-webkit-scrollbar { display: none }
  .fpk-struck { background: linear-gradient(currentColor, currentColor) 0 55% / 100% 1.5px no-repeat }
  @keyframes fpk-rise { from { opacity: 0; transform: translateY(32px) } }
  @keyframes fpk-fade { from { opacity: 0 } }
  .fpk-rise { animation: fpk-rise .38s cubic-bezier(.2, 1.2, .4, 1) }
  .fpk-fade { animation: fpk-fade .2s linear }
  @media (prefers-color-scheme: dark) {
    .fpk { --c-fpa-accent: 39 133 87; --fp-green: 61 214 140; --fp-slate: 94 121 141; --fp-slate-text: 157 180 199 }
    .fpk .bg-brand-raised .text-brand-muted\\/75, .fpk .bg-brand-raised .text-brand-muted\\/80 { color: rgb(var(--c-fpa-muted) / .9) }
  }
  @media (prefers-reduced-motion: reduce) { .fpk-rise, .fpk-fade { animation: none } }
`;

const green = "text-[rgb(var(--fp-green))]";
const slateText = "text-[rgb(var(--fp-slate-text))]";
const red = "text-red-700 dark:text-red-400";
const primary = "bg-brand-accent text-white transition-colors hover:brightness-95";
const quiet = "text-brand-muted/75 transition-colors hover:text-brand-muted";
const caps = "text-xs font-semibold uppercase tracking-wide";
const card = "rounded-lg border border-brand-muted/15 bg-brand-surface";

/** A 390 by 844 phone with the app in it. Anything the app doesn't have goes outside, in `after`. */
function Phone({ label, children, after }: { label: string; children: ReactNode; after?: ReactNode }) {
  return (
    <div role="group" aria-label={label} className="mx-auto w-full max-w-[390px]">
      <div className={`fpk ${bricolage.variable} relative aspect-[390/844] w-full overflow-hidden rounded-[32px] bg-brand-bg text-brand-muted ring-1 ring-black/15 dark:ring-white/15`}>
        <style>{CSS}</style>
        {children}
      </div>
      {after && <div className="mt-4">{after}</div>}
    </div>
  );
}

/** A control for the demo itself, so it looks like the page and not like the app. */
export function Outside({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="min-h-11 flex-1 rounded-lg border border-site-strong px-3 text-sm font-semibold text-site-ink transition-colors hover:bg-site-raised">
      {children}
    </button>
  );
}

/* ── Recipes ── */

/** Calories, protein, carbs and fat. */
type Nutrition = [number, number, number, number];
/** Name, amount for the whole recipe, and which store section it's in. */
type Ingredient = [string, string, number];
type Option = [string, string, number, Nutrition];
type Recipe = {
  id: string; name: string; serves: number; n: Nutrition; core: Ingredient[];
  variants?: { id: string; name: string; n: Nutrition; items: Ingredient[] }[];
  slots?: { id: string; label: string; options: Option[] }[];
};

const CATEGORIES = ["Produce", "Proteins", "Grains & Carbs", "Dairy", "Canned & Dry Goods", "Condiments & Spices", "Frozen", "Other"];

/** The app's own starter recipes. Nutrition is one serving, worked out by the app. */
const RECIPES: Recipe[] = [
  {
    id: "protein-plate", name: "Protein Plate", serves: 1, n: [0, 0, 0, 0],
    core: [],
    slots: [
      {
        id: "protein", label: "Protein",
        options: [
          ["Chicken breast", "1 breast", 1, [194.88, 39.2022, 0, 3.3582]],
          ["Steak", "1 steak", 1, [248.2, 37.366, 0.374, 9.707]],
          ["Pork chop", "1 chop", 1, [163.85, 25.7753, 0, 6.1924]],
          ["Salmon", "1 fillet", 1, [354.42, 39.4614, 0, 20.6514]],
          ["Ground turkey", "6 oz", 1, [251.7436, 33.4411, 0, 13.0294]],
        ],
      },
      {
        id: "carb", label: "Carb",
        options: [
          ["Brown rice", "1/4 cup dry", 2, [170.2, 3.3531, 35.4691, 1.5309]],
          ["Wild rice", "1/4 cup dry", 2, [152.575, 5.4357, 32.1598, 0.7225]],
          ["Potatoes", "1 medium", 2, [164.01, 4.3665, 37.2537, 0.1917]],
          ["Sweet potatoes", "1 medium", 2, [100.1, 2.054, 22.529, 0.494]],
          ["Pasta", "2 oz dry", 2, [209.223, 3.9917, 45.5358, 0.584]],
          ["Quinoa", "1/4 cup dry", 2, [156.4, 6.001, 27.268, 2.5798]],
        ],
      },
      {
        id: "vegetable", label: "Vegetable",
        options: [
          ["Broccoli", "1 cup florets", 0, [30.94, 2.5662, 6.0424, 0.3367]],
          ["Asparagus", "5 spears", 0, [19.2, 1.152, 4.08, 0.176]],
          ["Brussels sprouts", "1 cup halved", 0, [29.92, 1.7336, 6.5208, 0.2464]],
          ["Green beans", "1 cup", 0, [16, 0.98, 3.27, 0.21]],
          ["Zucchini", "1 medium", 0, [33.32, 2.3716, 6.0956, 0.6272]],
          ["Spinach", "2 cups fresh", 0, [13.8, 1.716, 2.178, 0.234]],
        ],
      },
    ],
  },
  {
    id: "rice-bowl", name: "Rice Bowl", serves: 4, n: [221.54, 4.2964, 41.5508, 4.0883],
    core: [["White rice", "1 cup dry", 2], ["Spring mix", "4 cups", 0], ["Cucumber", "1", 0], ["Cherry tomatoes", "1 cup", 0], ["Olive oil", "1 tbsp", 5]],
    variants: [
      { id: "rb-greek", name: "Greek", n: [113.7491, 6.1909, 6.9961, 7.3225], items: [["Feta cheese", "4 oz", 3], ["Kalamata olives", "1/2 cup", 4], ["Red onion", "1/2", 0], ["Lemon", "1", 0], ["Tzatziki", "1/2 cup", 3]] },
      { id: "rb-japanese", name: "Japanese BBQ", n: [66.85, 5.7065, 6.5869, 2.4107], items: [["Edamame", "1 cup", 4], ["Pickled ginger", "2 tbsp", 0], ["Sesame seeds", "1 tsp", 5], ["Teriyaki sauce", "3 tbsp", 4], ["Scallions", "2", 0]] },
      { id: "rb-mexican", name: "Mexican", n: [207.2788, 5.4365, 18.8598, 14.1157], items: [["Black beans", "1 can", 4], ["Avocado", "2", 0], ["Salsa", "1/2 cup", 4], ["Lime", "1", 0], ["Fresh cilantro", "1/4 cup", 0]] },
      { id: "rb-korean", name: "Korean", n: [22.4625, 0.8476, 4.2364, 0.512], items: [["Bok choy", "1 cup shredded", 0], ["Carrots", "1 cup shredded", 0], ["Scallions", "2", 0], ["Sesame seeds", "1 tsp", 5], ["Jalapeño", "1 pepper", 0], ["Fresh ginger", "1 tbsp", 0]] },
      { id: "rb-thai", name: "Thai Peanut", n: [96.965, 4.2649, 8.5229, 6.3217], items: [["Carrots", "1 cup shredded", 0], ["Bean sprouts", "1 cup", 0], ["Peanut butter", "2 tbsp", 4], ["Peanuts", "2 tbsp", 4], ["Lime", "1", 0], ["Fresh cilantro", "1/4 cup", 0]] },
      { id: "rb-caprese", name: "Italian Caprese", n: [93.3527, 8.8478, 0.986, 5.9148], items: [["Fresh mozzarella", "4 oz", 3], ["Fresh basil", "1/4 cup", 0], ["Parmesan", "4 tbsp", 3]] },
      { id: "rb-hawaiian", name: "Hawaiian", n: [82.9573, 9.7142, 8.6886, 1.6304], items: [["Shrimp", "4 oz", 1], ["Mango", "1 cup", 0], ["Edamame", "1/2 cup", 4], ["Scallions", "2", 0], ["Sesame seeds", "1 tsp", 5]] },
      { id: "rb-southwest", name: "Southwest", n: [135.635, 3.8548, 16.6982, 7.5573], items: [["Corn", "1 cup", 0], ["Black beans", "1/2 can", 4], ["Avocado", "1", 0], ["Jalapeño", "1 pepper", 0], ["Lime", "1", 0]] },
    ],
  },
  {
    id: "breakfast-burrito", name: "Breakfast Burrito", serves: 6, n: [297.3383, 14.6052, 25.1909, 14.9435],
    core: [["Flour tortillas", "6 large", 2], ["Eggs", "6", 1], ["Shredded cheese", "1 cup", 3], ["Breakfast sausage", "1 lb", 1], ["Frozen hash browns", "2 cups", 6], ["Salt & pepper", "to taste", 5]],
  },
  {
    id: "turkey-bolognese", name: "Ground Turkey Bolognese", serves: 6, n: [377.5957, 20.1576, 53.2803, 9.0905],
    core: [["Ground turkey", "1 lb", 1], ["Pasta", "12 oz dry", 2], ["Diced tomatoes", "1 can", 4], ["Carrots", "1 cup diced", 0], ["Celery", "2 stalks", 0], ["Onion", "1 medium", 0], ["Garlic", "4 cloves", 0], ["Olive oil", "1 tbsp", 5], ["Italian seasoning", "1 tsp", 5]],
  },
  {
    id: "overnight-oats", name: "Overnight Oats", serves: 4, n: [310.8875, 14.1937, 47.9275, 7.9986],
    core: [["Rolled oats", "2 cups", 2], ["Greek yogurt", "1 cup", 3], ["Chia seeds", "4 tbsp", 5], ["Banana", "2", 0], ["Almond milk", "2 cups", 3]],
  },
];

const recipeOf = (id: string) => RECIPES.find((r) => r.id === id)!;
const add = (a: Nutrition, b: Nutrition) => a.map((x, i) => x + b[i]) as Nutrition;
const edge = (list: Nutrition[], pick: (...n: number[]) => number) => [0, 1, 2, 3].map((k) => pick(...list.map((n) => n[k]))) as Nutrition;

/** One serving, from lowest to highest while a choice is still open. */
function servingOf(r: Recipe, variants: string[] = [], picks: Record<string, string[]> = {}): [Nutrition, Nutrition] {
  const open = r.slots
    ? r.slots.map((s) => s.options.filter((o) => !picks[s.id]?.length || picks[s.id].includes(o[0])).map((o) => o[3]))
    : r.variants ? [r.variants.filter((v) => !variants.length || variants.includes(v.id)).map((v) => v.n)] : [];
  return [open.reduce((n, list) => add(n, edge(list, Math.min)), r.n), open.reduce((n, list) => add(n, edge(list, Math.max)), r.n)];
}

/** What was made, in the app's words: a variant's name, or the plate's parts in order. */
function nutritionOf(recipeId: string, made: string): Nutrition {
  const r = recipeOf(recipeId);
  return servingOf(r, r.variants?.filter((v) => v.name === made).map((v) => v.id), Object.fromEntries((r.slots ?? []).map((s, i) => [s.id, [made.split(" · ")[i]]])))[0];
}

const AMOUNT = /^(\d+ \d+\/\d+|\d+\/\d+|\d+)\s*(.*)$/;
const FRACTIONS: [number, string][] = [[1 / 8, "1/8"], [1 / 4, "1/4"], [1 / 3, "1/3"], [3 / 8, "3/8"], [1 / 2, "1/2"], [5 / 8, "5/8"], [2 / 3, "2/3"], [3 / 4, "3/4"], [7 / 8, "7/8"]];
const numberIn = (s: string) => s.split(" ").reduce((sum, p) => sum + Number(p.split("/")[0]) / Number(p.split("/")[1] ?? 1), 0);
function written(n: number) {
  const whole = Math.floor(n + 1e-9);
  const rest = n - whole;
  if (rest < 0.01) return String(whole);
  const hit = FRACTIONS.find(([v]) => Math.abs(rest - v) < 0.002);
  return hit ? (whole ? `${whole} ${hit[1]}` : hit[1]) : String(parseFloat(n.toFixed(2)));
}
function scale(amount: string, by: number) {
  const m = amount.match(AMOUNT);
  return m ? `${written(numberIn(m[1]) * by)} ${m[2]}`.trim() : amount;
}
function total(amounts: string[]) {
  const parts = amounts.map((a) => a.match(AMOUNT));
  const same = parts.every((p) => p && p[2] === parts[0]![2]);
  return same ? `${written(parts.reduce((n, p) => n + numberIn(p![1]), 0))} ${parts[0]![2]}`.trim() : [...new Set(amounts)].join(" + ");
}

/* ── Days and the app's data ── */

/** Days are numbers. 0 is Monday, January 4, 2027. */
const dateOf = (day: number) => new Date(Date.UTC(2027, 0, 4 + day));
const say = (day: number, how: Intl.DateTimeFormatOptions) => dateOf(day).toLocaleDateString("en-US", { ...how, timeZone: "UTC" });
const short = (day: number) => say(day, { month: "short", day: "numeric" });
const weekday = (day: number) => say(day, { weekday: "short" });
const mondayOf = (day: number) => Math.floor(day / 7) * 7;
const weekOf = (day: number) => Array.from({ length: 7 }, (_, i) => mondayOf(day) + i);

const TIMES = ["Breakfast", "Lunch", "Snack", "Dinner"] as const;
type Time = (typeof TIMES)[number];
type Tab = "plan" | "prep" | "schedule" | "meals";
type Entry = { id: string; recipe: string; servings: number; variant?: string; picks: Record<string, string[]>; folded?: boolean };
type Pending = { id: string; recipe: string; servings: number; variant?: string; picks: Record<string, string[]> };
type Batch = { id: string; recipe: string; made: string; total: number; left: number; day: number; frozen?: boolean };
type Slot = { id: string; day: number; time: Time; batch: string; eaten?: boolean };
type Open =
  | { is: "recipes" }
  | { is: "finish" }
  | { is: "slots"; batch: string; sure?: boolean }
  | { is: "assign"; day: number; time: Time }
  | { is: "swap"; slot: string };

export type FreshPrep = {
  day: number; hour: number; tab: Tab; planTab: "picks" | "shopping"; view: "daily" | "weekly"; sort: "category" | "recipe";
  plan: Entry[]; ticked: string[]; pending: Pending[]; batches: Batch[]; slots: Slot[];
  /** The day of every meal eaten so far. */
  ate: number[];
  sessions: number; target: number; tip: boolean;
  open?: Open;
  moved?: { now: Pending[]; kept: string[]; plan: Entry[]; ticked: string[] };
  prepped?: string;
  undo?: { slot: string; name: string };
  next: number;
};

/** The app with nothing in it. Each demo fills in its own day. */
export const EMPTY: FreshPrep = { day: 2, hour: 9, tab: "schedule", planTab: "picks", view: "daily", sort: "category", plan: [], ticked: [], pending: [], batches: [], slots: [], ate: [], sessions: 5, target: 7, tip: true, next: 1 };

type Change = Partial<FreshPrep> | ((s: FreshPrep) => Partial<FreshPrep>);
type Page = { s: FreshPrep; set: (change: Change) => void };

const shelf = (b: Batch) => (b.frozen ? 90 : 4);
const expires = (b: Batch) => b.day + shelf(b);
const daysLeft = (s: FreshPrep, b: Batch) => expires(b) - s.day;
const freshness = (s: FreshPrep, b: Batch) => (daysLeft(s, b) <= 0 ? "expired" : daysLeft(s, b) / shelf(b) <= 0.25 ? "expiring" : "fresh");
const unscheduled = (s: FreshPrep, b: Batch) => Math.max(0, b.left - s.slots.filter((x) => x.batch === b.id && !x.eaten).length);
const nameOf = (x: { recipe: string }) => recipeOf(x.recipe).name;
const many = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);

function streakOf(s: FreshPrep) {
  const weeks = new Set(s.ate.map(mondayOf));
  let n = 0;
  while (weeks.has(mondayOf(s.day) - 7 * n)) n++;
  return n;
}

function logged(s: FreshPrep, meal: { recipe: string; made: string; servings: number; day: number; frozen: boolean }): Partial<FreshPrep> {
  return {
    batches: [{ id: `new${s.next}`, recipe: meal.recipe, made: meal.made, total: meal.servings, left: meal.servings, day: meal.day, frozen: meal.frozen }, ...s.batches],
    sessions: s.sessions + 1, prepped: nameOf(meal), moved: undefined, next: s.next + 1,
  };
}

/* ── Small parts ── */

const LINE = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

const NAV: { id: Tab | "recipes"; label: string; icon: ReactNode }[] = [
  { id: "plan", label: "Plan", icon: <><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" /><rect x="9" y="3" width="6" height="4" rx="1" /><path d="M9 12h6M9 16h3" /></> },
  { id: "prep", label: "Prep", icon: <><path d="M6 10h12v7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-7ZM5 10h14M9 10V8.5C9 7.7 10.3 7 12 7s3 .7 3 1.5V10" /><circle cx="12" cy="6.5" r="0.8" fill="currentColor" stroke="none" /><path d="M6 13.5H3.5a.5.5 0 0 1 0-1H6M18 13.5h2.5a.5.5 0 0 0 0-1H18" /></> },
  { id: "schedule", label: "Schedule", icon: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /><path strokeWidth="2" d="M8 14h0M12 14h0M16 14h0M8 18h0M12 18h0" /></> },
  { id: "meals", label: "Ready", icon: <><path d="M2 15c0 3.3 4.5 6 10 6s10-2.7 10-6M2 12c0 3.3 4.5 6 10 6s10-2.7 10-6" /><path d="M12 3C6.5 3 2 5.7 2 9s4.5 6 10 6 10-2.7 10-6-4.5-6-10-6Z" /></> },
  { id: "recipes", label: "Recipes", icon: <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /> },
];

const LEFT_LEAF = "M54 68C52 51 41 44 27 45C28 59 38 69 54 68Z";
const RIGHT_LEAF = "M54 63C52 44 64 33 81 34C82 51 72 62 54 63Z";
const BOWL = "M31 60H77A23 21 0 0 1 31 60Z";
const Sprout = () => <g transform="translate(54 42) scale(.62) translate(-54 -54)"><path d="M54 88V62" stroke="currentColor" strokeWidth="7" strokeLinecap="round" /><path d={LEFT_LEAF} /><path d={RIGHT_LEAF} /></g>;

/** The app's picture for a finished step, on its own green in light and dark. */
function Art({ steaming }: { steaming?: boolean }) {
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true" className="shrink-0 rounded-2xl">
      <rect width="72" height="72" fill="#193B2D" />
      <g transform="translate(-18 -18)">
        {steaming ? (
          <>
            <path fill="none" stroke="#ECEEED" strokeWidth="3" strokeLinecap="round" opacity=".55" d="M43 45C39 41 47 38 43 34S46 29 44 27M54 42C50 38 58 34 54 30S57 25 55 23M65 45C61 41 69 38 65 34S68 29 66 27" />
            <path fill="#3DD68C" d="M35 60C36 53 42 53 45 54C48 49 57 48 61 53C66 51 72 54 73 60Z" />
          </>
        ) : (
          <g fill="#3DD68C" color="#3DD68C"><Sprout /></g>
        )}
        <path d={BOWL} fill="#ECEEED" stroke="#ECEEED" strokeWidth="3" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

const Eaten = ({ big }: { big?: boolean }) => (
  <span className={`inline-flex items-center gap-1.5 font-medium ${green} ${big ? "text-sm" : "text-xs"}`}>
    <svg width="20" height="17" viewBox="28 44 52 42" aria-hidden="true" className="shrink-0">
      <path d={BOWL} fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      <path d="M45 68l6 6 12-10" fill="none" stroke="rgb(var(--c-fpa-surface))" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    Eaten
  </span>
);

const Chevron = ({ up, soft }: { up: boolean; soft?: boolean }) => <svg {...LINE} width="14" height="14" strokeWidth="2" className={`shrink-0 ${soft ? "text-brand-muted/60" : ""} transition-transform ${up ? "rotate-180" : ""}`}><path d="M6 9l6 6 6-6" /></svg>;
const Fold = ({ open }: { open: boolean }) => <span aria-hidden="true" className="text-xs text-brand-muted/75">{open ? "▲" : "▼"}</span>;

/** One serving in a line. Each number stays with its word. */
function Serving({ n, max = n, className = "" }: { n: Nutrition; max?: Nutrition; className?: string }) {
  return (
    <span className={`block text-xs text-brand-muted/75 ${className}`}>
      Per serving:{" "}
      {["cal", "protein", "carbs", "fat"].map((word, i) => {
        const [a, b] = [Math.round(n[i]), Math.round(max[i])];
        return <span key={word}>{i > 0 && " · "}<span className="whitespace-nowrap"><span className="font-semibold text-brand-muted">{a === b ? a : `${a}–${b}`}{i ? "g" : ""}</span> {word}</span></span>;
      })}
    </span>
  );
}

function Switch<T extends string>({ label, value, options, onChange, size }: { label: string; value: T; options: [T, ReactNode][]; onChange: (v: T) => void; size: "page" | "wide" | "small" }) {
  const box = { page: "mb-5 rounded-lg p-1", wide: "mb-4 rounded-lg p-0.5", small: "rounded-md p-0.5" }[size];
  const item = { page: "flex-1 rounded-md py-2 text-sm", wide: "flex-1 rounded-md px-2.5 py-1.5 text-xs", small: "rounded px-2.5 py-1 text-xs" }[size];
  return (
    <div role="group" aria-label={label} className={`flex border border-brand-muted/15 bg-brand-surface ${box}`}>
      {options.map(([id, text]) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)} className={`font-medium transition-colors ${item} ${value === id ? "bg-brand-raised text-brand-muted" : quiet}`}>{text}</button>
      ))}
    </div>
  );
}

const chip = (on: boolean) => `rounded-lg border px-3 py-1.5 transition-colors ${on ? "border-brand-accent bg-brand-accent text-white" : "border-brand-muted/20 bg-brand-bg text-brand-muted/80 hover:border-brand-accent/50"}`;

/** A sheet over the dimmed page, inside the phone. Escape or a tap outside closes it. */
function Sheet({ onClose, children, className = "", alert }: { onClose: () => void; children: (id: string) => ReactNode; className?: string; alert?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => {
    box.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div onClick={onClose} className="fpk-fade absolute inset-0 z-20 flex items-end justify-center bg-black/70 p-4">
      <div
        ref={box} tabIndex={-1} role={alert ? "alertdialog" : "dialog"} aria-modal="true" aria-labelledby={id}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
          if (e.key !== "Tab" || !box.current) return;
          const stops = [...box.current.querySelectorAll<HTMLElement>("button, [tabindex='0']")];
          const at = stops.indexOf(document.activeElement as HTMLElement);
          const next = e.shiftKey ? (at <= 0 ? stops.length - 1 : -1) : at === stops.length - 1 ? 0 : -1;
          if (next < 0) return;
          e.preventDefault();
          stops[next]?.focus();
        }}
        className={`fpk-rise flex max-h-full w-full max-w-sm flex-col rounded-xl border border-brand-muted/15 bg-brand-surface shadow-2xl outline-none ${className}`}
      >
        {children(id)}
      </div>
    </div>
  );
}

const SheetHead = ({ children, onClose }: { children: ReactNode; onClose: () => void }) => (
  <div className="flex shrink-0 items-start justify-between border-b border-brand-muted/10 px-5 py-4">
    <div className="min-w-0">{children}</div>
    <button type="button" onClick={onClose} aria-label="Close" className={`-m-2.5 flex h-11 w-11 shrink-0 items-center justify-center text-lg leading-none ${quiet}`}>×</button>
  </div>
);
const row = "w-full rounded-lg border px-3 text-left transition-colors hover:border-brand-accent hover:bg-brand-accent/10";

/* ── Plan ── */

type Shopping = { keys: string[]; name: string; amount: string; from?: string; head?: string };

function shoppingList(s: FreshPrep) {
  const rows = s.plan.flatMap((e, i) => {
    const r = recipeOf(e.recipe);
    const twins = s.plan.filter((x) => x.recipe === e.recipe);
    const title = `${r.name}${twins.length > 1 ? `, Meal ${twins.indexOf(e) + 1}` : ""}${e.servings > 1 ? ` (×${e.servings})` : ""}`;
    const variant = r.variants?.find((v) => v.id === e.variant);
    const items: [Ingredient | Option, string?][] = [
      ...[...r.core, ...(variant?.items ?? [])].map((x) => [x] as [Ingredient]),
      ...(r.slots ?? []).flatMap((slot) => {
        const picks = e.picks[slot.id] ?? [];
        return picks.map((p) => [slot.options.find((o) => o[0] === p)!, picks.length > 1 ? slot.label : undefined] as [Option, string?]);
      }),
    ];
    return items.map(([x, head]) => ({ entry: i, title, head, key: `${e.id}-${x[0]}`, name: x[0], amount: scale(x[1], e.servings / r.serves), category: x[2] }));
  });
  const sections: { title: string; items: Shopping[] }[] = [];
  if (s.sort === "recipe") {
    s.plan.forEach((_, i) => {
      const mine = rows.filter((r) => r.entry === i);
      if (mine.length) sections.push({ title: mine[0].title, items: mine.map((r) => ({ keys: [r.key], name: r.name, amount: r.amount, head: r.head })) });
    });
  } else {
    CATEGORIES.forEach((title, c) => {
      const names = [...new Set(rows.filter((r) => r.category === c).map((r) => r.name))];
      if (names.length) sections.push({ title, items: names.map((name) => {
        const same = rows.filter((r) => r.name === name);
        return { keys: same.map((r) => r.key), name, amount: same.length > 1 ? total(same.map((r) => r.amount)) : same[0].amount, from: same.length > 1 ? undefined : same[0].title };
      }) });
    });
  }
  return sections;
}
const isTicked = (s: FreshPrep, item: Shopping) => item.keys.every((k) => s.ticked.includes(k));
const leftToBuy = (s: FreshPrep) => shoppingList(s).flatMap((x) => x.items).filter((i) => !isTicked(s, i));

function PlanPage({ s, set }: Page) {
  const left = leftToBuy(s).length;
  const change = (id: string, to: Partial<Entry>) => set((now) => ({ plan: now.plan.map((e) => (e.id === id ? { ...e, ...to } : e)) }));
  return (
    <>
      <Switch label="Plan" size="page" value={s.planTab} onChange={(planTab) => set({ planTab })} options={[["picks", "What to Prep"], ["shopping", <span key="s" className="inline-flex items-center">Shopping List{left > 0 && <> <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FFC53D] text-xs font-semibold text-[#1A211E]">{left}</span></>}</span>]]} />
      {s.planTab === "shopping" ? <ShoppingPage s={s} set={set} /> : (
        <>
          {s.plan.length > 0 && (
            <div className={`mb-4 flex items-center justify-between px-3 py-2.5 ${card}`}>
              <p className="text-sm font-medium">{sum(s.plan.map((e) => e.servings))} meals planned</p>
              <p className="text-xs text-brand-muted/75">{many(s.plan.length, "recipe")}</p>
            </div>
          )}
          <button type="button" onClick={() => set({ open: { is: "recipes" } })} className={`mb-4 w-full rounded-lg border border-dashed border-brand-muted/25 py-2.5 text-sm hover:border-brand-accent/50 ${quiet}`}>+ Add a meal to this week&apos;s plan</button>
          {!s.plan.length && (
            <div className="py-12 text-center">
              <svg {...LINE} width="36" height="36" strokeWidth="1" className="mx-auto mb-4 text-brand-muted/20">{NAV[0].icon}</svg>
              <p className="font-medium text-brand-muted/80">Nothing planned yet</p>
            </div>
          )}
          <div className="space-y-3">
            {s.plan.map((e) => <EntryCard key={e.id} s={s} entry={e} change={(to) => change(e.id, to)} remove={() => set({ plan: s.plan.filter((x) => x.id !== e.id) })} />)}
          </div>
        </>
      )}
    </>
  );
}

function summaryOf(e: Entry, r: Recipe) {
  if (!r.slots) return r.variants?.find((v) => v.id === e.variant)?.name ?? "";
  const parts = r.slots.map((x) => (e.picks[x.id] ?? []).join(" or ")).filter(Boolean);
  return !parts.length ? "Nothing configured yet" : parts.length < r.slots.length ? `${parts.length} of ${r.slots.length} components set` : parts.join(" · ");
}

function EntryCard({ s, entry: e, change, remove }: { s: FreshPrep; entry: Entry; change: (to: Partial<Entry>) => void; remove: () => void }) {
  const r = recipeOf(e.recipe);
  const twins = s.plan.filter((x) => x.recipe === e.recipe);
  const name = `${r.name}${twins.length > 1 ? `, Meal ${twins.indexOf(e) + 1}` : ""}`;
  const more = !!(r.slots || r.variants);
  const open = more && !e.folded;
  const [n, max] = servingOf(r, e.variant ? [e.variant] : [], e.picks);
  const step = "flex h-11 w-11 items-center justify-center rounded border border-brand-muted/20 text-sm leading-none hover:border-brand-accent";
  const title = <span className="text-sm font-medium">{name}</span>;
  const summary = summaryOf(e, r);
  return (
    <div role="group" aria-label={name} className={`overflow-hidden ${card}`}>
      <div className="flex items-center gap-3 px-4 py-3 [@container_(max-width:330px)]:flex-wrap">
        {more ? (
          <button type="button" aria-expanded={open} onClick={() => change({ folded: open })} className="min-w-0 flex-1 text-left [@container_(max-width:330px)]:basis-3/5">
            <span className="flex items-center gap-2">{title}<Fold open={open} /></span>
            {!open && summary && <span className="mt-0.5 block truncate text-xs text-brand-muted/75">{summary}</span>}
          </button>
        ) : <p className="min-w-0 flex-1 leading-5 [@container_(max-width:330px)]:basis-3/5">{title}</p>}
        <div className="flex shrink-0 items-center gap-1.5 [@container_(max-width:330px)]:order-last">
          <button type="button" aria-label={`Fewer ${name} meals`} onClick={() => change({ servings: Math.max(1, e.servings - 1) })} className={`${step} ${quiet}`}>−</button>
          <output aria-live="polite" className="w-5 text-center text-sm font-medium">{e.servings}</output>
          <button type="button" aria-label={`More ${name} meals`} onClick={() => change({ servings: e.servings + 1 })} className={`${step} ${quiet}`}>+</button>
          <span className="ml-0.5 text-xs text-brand-muted/75">meals</span>
        </div>
        <button type="button" onClick={remove} aria-label={`Remove ${name} from plan`} className={`-m-2.5 flex h-11 w-11 shrink-0 items-center justify-center text-xl leading-none ${quiet}`}>×</button>
      </div>
      <Serving n={n} max={max} className="-mt-1 px-4 pb-3" />
      {open && (
        <div className="space-y-4 border-t border-brand-muted/10 px-4 py-3">
          {r.slots?.map((slot) => {
            const picked = e.picks[slot.id] ?? [];
            return (
              <div key={slot.id} role="group" aria-label={slot.label}>
                <p className={`mb-2 text-brand-muted/75 ${caps}`}>{slot.label}</p>
                <div className="flex flex-wrap gap-2">
                  {slot.options.map(([o]) => <button key={o} type="button" aria-pressed={picked.includes(o)} onClick={() => change({ picks: { ...e.picks, [slot.id]: picked.includes(o) ? picked.filter((x) => x !== o) : [...picked, o] } })} className={`text-xs ${chip(picked.includes(o))}`}>{o}</button>)}
                </div>
              </div>
            );
          })}
          {r.variants && (
            <div role="group" aria-label="Choose a variant">
              <p className="mb-2 text-[11px] uppercase tracking-wide text-brand-muted/75">Choose a variant</p>
              <div className="flex flex-wrap gap-2">
                {r.variants.map((v) => <button key={v.id} type="button" aria-pressed={e.variant === v.id} onClick={() => change({ variant: e.variant === v.id ? undefined : v.id })} className={`text-sm font-medium ${chip(e.variant === v.id)}`}>{v.name}</button>)}
              </div>
              {!e.variant && <p className="mt-2 text-xs text-brand-muted/75">Pick one to include its ingredients in the shopping list.</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/** Meals with a choice still open stay in the plan. */
function finishShopping(s: FreshPrep): Partial<FreshPrep> {
  const ready = (e: Entry) => { const r = recipeOf(e.recipe); return r.slots ? r.slots.some((x) => e.picks[x.id]?.length) : !r.variants || !!e.variant; };
  const now = s.plan.filter(ready).map(({ id, recipe, servings, variant, picks }) => ({ id, recipe, servings, variant, picks }));
  const plan = s.plan.filter((e) => !ready(e));
  return { open: undefined, pending: [...s.pending, ...now], plan, ticked: now.length ? [] : s.ticked, moved: { now, kept: plan.map(nameOf), plan: s.plan, ticked: s.ticked } };
}

function ShoppingPage({ s, set }: Page) {
  const [folds, setFolds] = useState<Record<string, boolean>>({});
  // Ticked rows go last and a finished section folds, but only once the ticking pauses.
  const [settled, setSettled] = useState(s.ticked);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = setTimeout(() => { if (!list.current?.querySelector(":focus-visible")) setSettled(s.ticked); }, 700);
    return () => clearTimeout(t);
  }, [s.ticked]);

  const sections = shoppingList(s);
  const all = sections.flatMap((x) => x.items);
  const done = all.filter((i) => isTicked(s, i)).length;
  const rested = (i: Shopping) => i.keys.every((k) => settled.includes(k));

  if (!all.length) return s.moved ? <MovedCard s={s} set={set} /> : (
    <div className="py-16 text-center">
      <svg {...LINE} width="36" height="36" strokeWidth="1" className="mx-auto mb-4 text-brand-muted/20"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18M16 10a4 4 0 0 1-8 0" /></svg>
      <p className="font-medium text-brand-muted/80">No items yet</p>
      <p className="mt-1.5 text-sm text-brand-muted/75">Add meals in the Plan tab first.</p>
    </div>
  );
  return (
    <div className="pb-20">
      {s.moved && <MovedCard s={s} set={set} />}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p aria-live="polite" className="text-xs text-brand-muted/75">{done} of {all.length} checked</p>
        <Switch label="Sort" size="small" value={s.sort} onChange={(sort) => set({ sort })} options={[["category", "By Category"], ["recipe", "By Recipe"]]} />
      </div>
      <div ref={list} onBlur={() => setSettled(s.ticked)} className="space-y-3">
        {sections.map(({ title, items }) => {
          const complete = items.every((i) => isTicked(s, i));
          const folded = folds[title] ?? items.every(rested);
          const heads = [...new Set(items.map((i) => i.head))];
          return (
            <div key={title}>
              <button type="button" aria-expanded={!folded} onClick={() => setFolds({ ...folds, [title]: !folded })} className="mb-2 flex w-full items-center justify-between">
                <span className={`${caps} ${complete ? green : "text-brand-muted/75"}`}>{title}{complete && " ✓"}</span>
                <Fold open={!folded} />
              </button>
              {!folded && (
                <div className={`divide-y divide-brand-muted/10 overflow-hidden ${card}`}>
                  {heads.flatMap((head) => {
                    const mine = items.filter((i) => i.head === head);
                    return [
                      head && <p key={`head-${head}`} className="bg-brand-raised/30 px-4 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wide text-brand-muted/75">{head}</p>,
                      ...[...mine.filter((i) => !rested(i)), ...mine.filter(rested)].map((i) => {
                        const on = isTicked(s, i);
                        return (
                          <button key={i.keys[0]} type="button" role="checkbox" aria-checked={on} onClick={() => set({ ticked: on ? s.ticked.filter((k) => !i.keys.includes(k)) : [...s.ticked, ...i.keys] })} className="flex w-full items-center gap-3 px-4 py-3 text-left">
                            <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${on ? "border-brand-accent bg-brand-accent" : "border-brand-muted/60"}`}>
                              {on && <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.5l3 3 6-7" /></svg>}
                            </span>
                            <span className="min-w-0 flex-1"><span className={`text-sm ${on ? "fpk-struck text-brand-muted/75" : ""}`}>{i.name}</span>{i.from && " "}{i.from && <span className="ml-1 text-xs text-brand-muted/75">{i.from}</span>}</span>
                            <span className="shrink-0 text-xs text-brand-muted/75">{i.amount}</span>
                          </button>
                        );
                      }),
                    ];
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MovedCard({ s, set }: Page) {
  const { now, kept, plan, ticked } = s.moved!;
  const n = now.length;
  if (!n) return (
    <div role="status" className="fpk-rise mb-5 rounded-xl border border-[#FFC53D]/40 bg-brand-surface p-4">
      <p className="text-base font-semibold">Nothing moved to Prep yet</p>
      <p className="mt-1 text-sm text-brand-muted/80">Pick a variant or build first for {kept.join(", ")}.</p>
      <button type="button" onClick={() => set({ moved: undefined, planTab: "picks" })} className={`mt-3 min-h-11 w-full rounded-lg text-sm font-semibold ${primary}`}>Pick now</button>
    </div>
  );
  return (
    <div role="status" className="fpk-rise mb-5 rounded-xl border border-brand-accent/25 bg-brand-surface p-4">
      <div className="flex items-center gap-4"><Art /><p className="text-base font-semibold">{many(n, "meal")} moved to Prep</p></div>
      <p className="mt-3 text-sm text-brand-muted/80">{now.map(nameOf).join(", ")}. Mark {n === 1 ? "it" : "them"} as prepped there once you&apos;ve cooked.</p>
      {kept.length > 0 && <p className="mt-1 text-sm text-brand-muted/80">Still in your plan: {kept.join(", ")}. Pick a variant or build first.</p>}
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => set({ moved: undefined, tab: "prep" })} className={`min-h-11 flex-1 rounded-lg text-sm font-semibold ${primary}`}>Go to Prep →</button>
        <button type="button" onClick={() => set({ moved: undefined, plan, ticked, pending: s.pending.filter((p) => !now.some((x) => x.id === p.id)) })} className={`min-h-11 rounded-lg border border-brand-muted/20 px-5 text-sm font-semibold ${green}`}>Undo</button>
      </div>
    </div>
  );
}

/* ── Prep ── */

function PrepPage({ s, set }: Page) {
  const [form, setForm] = useState(false);
  const waiting = s.pending.length;
  const log = <LogForm key={s.next} s={s} set={set} />;
  return (
    <>
      <div className="mb-5">
        <h5 className="text-xl font-semibold">Log Prep</h5>
        {waiting > 0 && <p className="mt-1 text-sm text-brand-muted/75">{many(waiting, "meal")} from your plan ready to confirm.</p>}
      </div>
      {s.tip && (
        <div role="note" className="mb-4 flex items-center gap-1 rounded-lg border border-brand-raised bg-brand-raised py-1 pl-4 pr-1">
          <p className="min-w-0 flex-1 py-2 text-sm leading-snug">Log what you cook here to track it all week. Meals from Plan show up here once you finish the shopping list.</p>
          <button type="button" onClick={() => set({ tip: false })} className={`min-h-11 shrink-0 px-3 text-sm font-semibold ${green}`}>Got it</button>
        </div>
      )}
      {s.prepped && <PreppedCard key={s.sessions} s={s} set={set} />}
      {waiting > 0 ? (
        <>
          <p className={`mb-3 text-brand-muted/80 ${caps}`}>From Your Plan</p>
          <div className="mb-6 space-y-3">{s.pending.map((p) => <PendingCard key={p.id} s={s} set={set} meal={p} />)}</div>
          <button type="button" aria-expanded={form} onClick={() => setForm(!form)} className="mt-2 flex w-full items-center justify-between rounded-xl border border-brand-muted/15 bg-brand-surface px-4 py-3 text-sm text-brand-muted/80">Log a different meal<Chevron up={form} /></button>
          {form && <div className="mt-2">{log}</div>}
        </>
      ) : log}
    </>
  );
}

function PendingCard({ s, set, meal }: Page & { meal: Pending }) {
  const r = recipeOf(meal.recipe);
  const [frozen, setFrozen] = useState(false);
  const [used, setUsed] = useState<Record<string, string>>(() => Object.fromEntries(Object.entries(meal.picks).filter(([, p]) => p.length === 1).map(([id, p]) => [id, p[0]])));
  const open = (r.slots ?? []).filter((x) => (meal.picks[x.id]?.length ?? 0) !== 1);
  const ready = open.every((x) => used[x.id] || !meal.picks[x.id]?.length);
  const made = r.slots ? r.slots.map((x) => used[x.id] ?? meal.picks[x.id]?.[0]).filter(Boolean).join(" · ") : r.variants?.find((v) => v.id === meal.variant)?.name ?? "";
  const [n, max] = servingOf(r, meal.variant ? [meal.variant] : [], { ...meal.picks, ...Object.fromEntries(Object.entries(used).map(([id, o]) => [id, [o]])) });
  return (
    <div role="group" aria-label={r.name} className={`overflow-hidden ${card}`}>
      <div className="flex items-start justify-between px-4 pb-3 pt-4">
        <div>
          <p className="text-sm font-medium">{r.name}</p>
          {made && <p className="mt-0.5 text-xs text-brand-muted/75">{made}</p>}
          <p className="mt-0.5 text-xs text-brand-muted/75">{many(meal.servings, "serving")}</p>
          <Serving n={n} max={max} className="mt-1" />
        </div>
        <button type="button" aria-label={`Remove ${r.name}`} onClick={() => set({ pending: s.pending.filter((p) => p.id !== meal.id) })} className={`-mr-1.5 -mt-0.5 h-6 w-6 shrink-0 text-xl leading-none ${quiet}`}>×</button>
      </div>
      {open.map((slot) => {
        const optional = !meal.picks[slot.id]?.length;
        const ask = `Which ${slot.label.toLowerCase()} did you use?${optional ? " (optional)" : ""}`;
        return (
          <div key={slot.id} role="group" aria-label={ask} className="px-4 pb-3">
            <p className="mb-2 text-xs text-brand-muted/75">{ask}</p>
            <div className="flex flex-wrap gap-2">
              {(optional ? slot.options.map(([name]) => name) : meal.picks[slot.id]).map((o) => <button key={o} type="button" aria-pressed={used[slot.id] === o} onClick={() => setUsed(optional && used[slot.id] === o ? Object.fromEntries(Object.entries(used).filter(([id]) => id !== slot.id)) : { ...used, [slot.id]: o })} className={`text-xs ${chip(used[slot.id] === o)}`}>{o}</button>)}
            </div>
          </div>
        );
      })}
      <div className="space-y-3 border-t border-brand-muted/10 px-4 pb-4 pt-3">
        <StorageSwitch frozen={frozen} onChange={setFrozen} small />
        <button type="button" disabled={!ready} onClick={() => set((now) => ({ ...logged(now, { recipe: meal.recipe, made, servings: meal.servings, day: now.day, frozen }), pending: now.pending.filter((p) => p.id !== meal.id) }))} className={`w-full rounded-lg py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-30 ${primary}`}>✓ Mark as Prepped</button>
      </div>
    </div>
  );
}

function StorageSwitch({ frozen, onChange, small }: { frozen: boolean; onChange: (frozen: boolean) => void; small?: boolean }) {
  return (
    <div role="group" aria-label="Storage" className={`flex ${small ? "gap-2" : "gap-3"}`}>
      {[false, true].map((f) => (
        <button key={String(f)} type="button" aria-pressed={frozen === f} onClick={() => onChange(f)} className={`flex-1 rounded-lg border font-medium transition-colors ${small ? "py-2 text-xs" : "py-2.5 text-sm"} ${frozen === f ? "border-[rgb(var(--fp-slate))] bg-[rgb(var(--fp-slate))] text-white" : "border-brand-muted/20 bg-brand-bg text-brand-muted/75"}`}>
          {small && <span aria-hidden="true">{f ? "🧊 " : "❄️ "}</span>}{f ? "Frozen" : "Refrigerated"}
        </button>
      ))}
    </div>
  );
}

function PreppedCard({ s, set }: Page) {
  const ready = s.batches.filter((b) => b.left > 0 && freshness(s, b) !== "expired").length;
  const streak = streakOf(s);
  const days = Math.round(ready / (s.target / 7));
  const covered = days >= 7 ? " You're set for the week." : days > 0 ? ` Covered through ${say(s.day + days - 1, { weekday: "long" })}.` : "";
  const facts: [string, string | number][] = [["In inventory", ready], ...(streak ? [["Streak", many(streak, "wk")] as [string, string]] : []), ["Session", `#${s.sessions}`]];
  return (
    <div role="status" className="fpk-rise mb-5 rounded-xl border border-brand-accent/25 bg-brand-surface p-4">
      <div className="mb-3 flex items-center gap-4">
        <Art steaming />
        <div className="min-w-0">
          <p className="text-base font-semibold leading-snug">{s.prepped} prepped.</p>
          <p className="mt-0.5 text-sm text-brand-muted/75">{many(ready, "meal")} ready.{covered}</p>
        </div>
      </div>
      <div className="mb-3 flex gap-2">
        {facts.map(([label, value]) => (
          <div key={label} className="flex-1 rounded-lg bg-brand-bg px-3 py-2.5 [@container_(max-width:330px)]:px-1">
            <p className="mb-1 text-[11px] text-brand-muted/75">{label}</p>
            <p className="text-sm font-semibold leading-none">{value}</p>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => set({ tab: "schedule", prepped: undefined })} className={`mb-2 w-full rounded-lg py-2.5 text-sm font-semibold ${primary}`}>Schedule these meals →</button>
      <button type="button" onClick={() => set({ prepped: undefined })} className={`w-full py-1.5 text-xs ${quiet}`}>Dismiss</button>
      {streak >= 2 && <p className={`mt-1 text-center text-xs ${green}`}>{streak}-week consistency streak.</p>}
    </div>
  );
}

function LogForm({ s, set }: Page) {
  const [id, setId] = useState("");
  const [variant, setVariant] = useState("");
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [servings, setServings] = useState(4);
  const [day, setDay] = useState(s.day);
  const [frozen, setFrozen] = useState(false);
  const r = RECIPES.find((x) => x.id === id);
  const made = r?.slots ? r.slots.map((x) => picks[x.id]).filter(Boolean).join(" · ") : variant;
  const ready = r && (r.slots ? r.slots.every((x) => picks[x.id]) : !r.variants || !!variant);
  const label = "mb-1.5 block text-sm font-medium text-brand-muted/80";
  const field = "w-full rounded-lg border border-brand-muted/20 bg-brand-bg px-3 py-2 text-sm text-brand-muted";
  const round = "flex h-8 w-8 items-center justify-center rounded-full border border-brand-muted/20 text-lg font-light text-brand-muted/80";
  const serving = r && servingOf(r, r.variants?.filter((v) => v.name === variant).map((v) => v.id), Object.fromEntries(Object.entries(picks).map(([k, o]) => [k, [o]])));
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); if (ready) set((now) => logged(now, { recipe: id, made, servings, day, frozen })); }}
      className={`space-y-5 p-6 [@container_(max-width:330px)]:p-4 ${card}`}
    >
      <label className="block"><span className={label}>Recipe</span>
        <select value={id} onChange={(e) => { setId(e.target.value); setVariant(""); setPicks({}); if (e.target.value) setServings(recipeOf(e.target.value).serves); }} className={field}>
          <option value="">Select a recipe...</option>
          {RECIPES.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
      </label>
      {r?.slots?.map((slot) => (
        <div key={slot.id} role="group" aria-label={slot.label}>
          <span className={label}>{slot.label}</span>
          <div className="flex flex-wrap gap-2">{slot.options.map(([o]) => <button key={o} type="button" aria-pressed={picks[slot.id] === o} onClick={() => setPicks({ ...picks, [slot.id]: o })} className={`text-sm ${chip(picks[slot.id] === o)}`}>{o}</button>)}</div>
        </div>
      ))}
      {r?.variants && (
        <label className="block"><span className={label}>Variant</span>
          <select value={variant} onChange={(e) => setVariant(e.target.value)} className={field}>
            <option value="">Select a variant...</option>
            {r.variants.map((v) => <option key={v.id}>{v.name}</option>)}
          </select>
        </label>
      )}
      {serving && <Serving n={serving[0]} max={serving[1]} />}
      <div role="group" aria-label="Servings">
        <span className={label}>Servings</span>
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Fewer servings" onClick={() => setServings(Math.max(1, servings - 1))} className={round}>−</button>
          <output aria-live="polite" className="w-8 text-center text-lg font-semibold">{servings}</output>
          <button type="button" aria-label="More servings" onClick={() => setServings(servings + 1)} className={round}>+</button>
        </div>
      </div>
      <label className="block"><span className={label}>Prep Date</span>
        <input type="date" required value={dateOf(day).toISOString().slice(0, 10)} onChange={(e) => { const t = Date.parse(e.target.value); if (!Number.isNaN(t)) setDay(Math.round((t - dateOf(0).getTime()) / 864e5)); }} className={field} />
      </label>
      <div>
        <span className={label}>Storage</span>
        <StorageSwitch frozen={frozen} onChange={setFrozen} />
        <p className="mt-2 text-xs text-brand-muted/75">Fresh for {frozen ? 90 : 4} days</p>
      </div>
      <button type="submit" disabled={!ready} className={`w-full rounded-lg py-2.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-30 ${primary}`}>Log Prep Session</button>
    </form>
  );
}

/* ── Ready ── */

type Filter = "Fridge" | "Frozen" | "Expiring" | "Expired" | "Unscheduled";

function ReadyPage({ s, set }: Page) {
  const [by, setBy] = useState<"urgency" | "recent">("urgency");
  const [filters, setFilters] = useState<Filter[]>([]);
  const [menu, setMenu] = useState(false);
  const has = s.batches.filter((b) => b.left > 0);
  const usedUp = s.batches.filter((b) => b.left === 0);
  const order = { expired: 0, expiring: 1, fresh: 2 };
  const match: Record<Filter, (b: Batch) => boolean> = {
    Fridge: (b) => !b.frozen,
    Frozen: (b) => !!b.frozen,
    Expiring: (b) => freshness(s, b) === "expiring",
    Expired: (b) => freshness(s, b) === "expired",
    Unscheduled: (b) => unscheduled(s, b) > 0,
  };
  const names = (Object.keys(match) as Filter[]).filter((f) => f !== "Expired" || filters.includes(f) || has.some(match.Expired));
  const shown = has
    .filter((b) => !filters.length || filters.some((f) => match[f](b)))
    .sort((a, b) => (by === "recent" ? b.day - a.day : order[freshness(s, a)] - order[freshness(s, b)] || daysLeft(s, a) - daysLeft(s, b)));
  const free = sum(has.map((b) => unscheduled(s, b)));
  const tile = "rounded-xl px-3.5 py-3 text-left [@container_(max-width:379px)]:px-2.5 [@container_(max-width:330px)]:!px-1.5";
  const big = `block text-[28px] leading-none tracking-tight tabular-nums ${display}`;
  const small = "mt-1.5 block text-[11px] font-semibold uppercase tracking-wider [@container_(max-width:379px)]:tracking-normal [@container_(max-width:330px)]:!tracking-tight [@container_(max-width:330px)]:text-[9px]";
  return (
    <>
      <h5 className="sr-only">Meals ready</h5>
      <div className="mb-5 grid grid-cols-3 gap-2.5 [@container_(max-width:330px)]:gap-1.5">
        {([["Meals", has.length], ["Servings", sum(has.map((b) => b.left))]] as const).map(([label, n]) => (
          <p key={label} className={`bg-brand-raised dark:bg-brand-surface ${tile}`}><span className={big}>{n}</span> <span className={`text-brand-muted/80 ${small}`}>{label}</span></p>
        ))}
        {free > 0 ? (
          <button type="button" onClick={() => setFilters(["Unscheduled"])} className={`bg-brand-accent text-white dark:bg-brand-raised dark:text-brand-muted ${tile}`}><span className={big}>{free}</span> <span className={small}>Unscheduled</span></button>
        ) : (
          <p className={`bg-brand-raised dark:bg-brand-surface ${tile}`}><span className={big}>0</span> <span className={`text-brand-muted/80 ${small}`}>Unscheduled</span></p>
        )}
      </div>
      {has.length > 0 ? (
        <>
          <Switch label="Sort" size="wide" value={by} onChange={setBy} options={[["urgency", "By urgency"], ["recent", "By recent"]]} />
          <div
            className="relative mb-4"
            onKeyDown={(e) => { if (e.key === "Escape") setMenu(false); }}
            onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(false); }}
          >
            {menu && <div aria-hidden="true" onClick={() => setMenu(false)} className="fixed inset-0 z-10" />}
            <button type="button" aria-expanded={menu} onClick={() => setMenu(!menu)} className={`relative z-10 flex w-full items-center gap-2 rounded-lg border bg-brand-surface px-3 py-2 text-left ${menu ? "border-brand-accent" : "border-brand-muted/15"}`}>
              <span className="shrink-0 text-xs font-medium text-brand-muted/80">Show</span>
              <span className="flex-1 truncate text-xs font-semibold">{names.filter((f) => filters.includes(f)).join(", ") || "All"}</span>
              <Chevron up={menu} soft />
            </button>
            {menu && (
              <div role="group" aria-label="Show" className="fpk-fade absolute inset-x-0 top-full z-10 mt-1 rounded-lg border border-brand-muted/15 bg-brand-surface py-1 shadow-lg">
                {(["All", ...names] as const).map((f) => (
                  <label key={f} className="flex cursor-pointer items-center gap-3 px-3 py-2.5 hover:bg-brand-raised/40">
                    <input type="checkbox" checked={f === "All" ? !filters.length : filters.includes(f)} onChange={() => setFilters(f === "All" ? [] : filters.includes(f) ? filters.filter((x) => x !== f) : [...filters, f])} className="h-4 w-4 accent-[rgb(var(--c-fpa-accent))]" />
                    <span className="flex-1 text-sm">{f}</span>
                    <span className="text-xs font-semibold tabular-nums text-brand-muted/75">{f === "All" ? has.length : has.filter(match[f]).length}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
          {!shown.length && <p className="py-10 text-center text-sm text-brand-muted/75">No meals match this filter.</p>}
          <div className="grid grid-cols-1 gap-3">{shown.map((b) => <MealCard key={b.id} s={s} set={set} batch={b} />)}</div>
        </>
      ) : (
        <div className="py-16 text-center">
          <svg {...LINE} width="36" height="36" strokeWidth="1" className="mx-auto mb-4 text-brand-muted/20">{NAV[1].icon}</svg>
          <p className="font-medium text-brand-muted/80">No meals in inventory</p>
          <p className="mx-auto mt-1.5 max-w-xs text-sm text-brand-muted/75">Cook a batch and log it as a prep session to start tracking your meals.</p>
          <button type="button" onClick={() => set({ tab: "prep" })} className={`mt-4 text-sm font-medium ${green}`}>Log a prep session →</button>
        </div>
      )}
      {usedUp.length > 0 && (
        <div className="mt-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-muted/75">Used Up</p>
          {usedUp.map((b) => (
            <div key={b.id} className="mb-1.5 flex items-center justify-between rounded-lg bg-brand-surface/40 px-3 py-2">
              <p className="text-sm text-brand-muted/75">{nameOf(b)}</p>
              <button type="button" onClick={() => set({ batches: s.batches.filter((x) => x.id !== b.id) })} className={`py-1 text-xs ${quiet}`}>Remove<span className="sr-only"> {nameOf(b)}</span></button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function MealCard({ s, set, batch: b }: Page & { batch: Batch }) {
  const [asking, setAsking] = useState(false);
  const status = freshness(s, b);
  const left = daysLeft(s, b);
  const free = unscheduled(s, b);
  const pill = "inline-flex items-center gap-1.5 rounded-full px-[9px] py-[3px] text-[11px] font-semibold";
  const fine = "bg-brand-raised text-brand-muted dark:text-[rgb(var(--fp-green))]";
  const look = {
    fresh: { text: "Fresh", pill: fine, bar: "bg-brand-accent" },
    expiring: { text: "Expiring soon", pill: "bg-amber-100 text-amber-900 dark:bg-[#FFC53D]/15 dark:text-[#FFCA16]", bar: "bg-amber-400" },
    expired: { text: "Expired", pill: "bg-red-100 text-red-800 dark:bg-red-400/10 dark:text-red-400", bar: "bg-red-500" },
  }[status];
  const act = "flex-1 rounded-lg px-2.5 py-[5px] text-[12px] font-semibold";
  const line = "border-t border-brand-muted/[0.08] pt-2.5";
  const name = nameOf(b);
  const n = nutritionOf(b.recipe, b.made);
  // Either way the batch is gone, with anything scheduled from it that wasn't eaten.
  const clear = () => set({ batches: s.batches.filter((x) => x.id !== b.id), slots: s.slots.filter((x) => x.batch !== b.id || x.eaten) });
  return (
    <div role="group" aria-label={b.made ? `${name}, ${b.made}` : name} className="flex flex-col gap-[11px] rounded-xl border border-brand-muted/15 bg-brand-surface p-4">
      <div className="flex items-start justify-between gap-2.5">
        <div>
          <p className="text-sm font-semibold leading-tight">{name}</p>
          {b.made && <p className="mt-0.5 text-[12px] text-brand-muted/75">{b.made}</p>}
        </div>
        <span className={`shrink-0 ${pill} ${b.frozen ? `bg-[rgb(var(--fp-slate)/.2)] ${slateText}` : fine}`}><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />{b.frozen ? "Frozen" : "Fridge"}</span>
      </div>
      <div className="flex flex-wrap gap-x-3.5 text-[11px] leading-[16.5px] text-brand-muted/75">
        <span>Prepped {short(b.day)}</span>
        <span><span className="font-semibold text-brand-muted">{b.left}</span> servings</span>
        {free > 0 ? <span><span className="font-semibold text-brand-muted">{free}</span> unscheduled</span> : <span>Fully scheduled</span>}
      </div>
      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className={`${pill} ${look.pill}`}>{look.text}</span>
          <span className="text-[11px] text-brand-muted/80">{left > 0 ? `${left}d · ${short(expires(b))}` : `Expired ${short(expires(b))}`}</span>
        </div>
        <div aria-hidden="true" className="h-1 overflow-hidden rounded-full bg-brand-bg"><div className={`h-full rounded-full ${look.bar}`} style={{ width: `${Math.max(0, Math.min(100, (left / shelf(b)) * 100))}%` }} /></div>
        {status === "expired" && <p className="mt-2 text-[11px] leading-snug text-brand-muted/80">Dates are estimates. Check it before you eat it, or clear it out.</p>}
      </div>
      <div className={`flex items-center gap-3 text-[11px] leading-[16.5px] text-brand-muted/75 ${line}`}>
        <span className="leading-tight">Per<br />serving</span>
        {["cal", "protein", "carbs", "fat"].map((word, i) => <span key={word} className="flex flex-col"><span className="text-xs font-semibold leading-[18px] text-brand-muted">{Math.round(n[i])}{i ? "g" : ""}</span> <span>{word}</span></span>)}
      </div>
      {asking ? (
        <div role="group" aria-label={`Remove ${name}`} className={line}>
          <p className="mb-1.5 text-[11px] text-brand-muted/75">Remove batch. What happened to the rest?</p>
          <div className="flex items-center gap-1.5">
            <button type="button" autoFocus onClick={clear} className={`border border-brand-accent/40 ${act} ${green}`}>Eaten</button>
            <button type="button" onClick={clear} className={`border border-red-400/40 ${act} ${red}`}>Tossed</button>
            <button type="button" onClick={() => setAsking(false)} className={`px-2 py-1 text-xs ${quiet}`}>Cancel</button>
          </div>
        </div>
      ) : (
        <div className={`flex gap-1.5 ${line}`}>
          {status === "expired" && <button type="button" onClick={() => setAsking(true)} className={`${act} ${primary}`}>Clear it out</button>}
          <button type="button" disabled={!free} onClick={() => set({ open: { is: "slots", batch: b.id } })} className={`${act} ${!free ? "cursor-not-allowed border border-brand-muted/15 text-brand-muted/75" : status === "expired" ? "border border-brand-muted/20 text-brand-muted/80" : primary}`}>{free ? "Schedule" : "Fully scheduled"}</button>
          {status !== "expired" && (
            <button type="button" aria-label="Remove meal" onClick={() => setAsking(true)} className={`flex h-8 w-8 items-center justify-center rounded-lg ${quiet}`}>
              <svg {...LINE} width="14" height="14"><path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></svg>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ── Schedule ── */

const SectionLabel = ({ children, right }: { children: ReactNode; right?: string }) => (
  <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-2">
    <h5 className="text-xs font-semibold uppercase tracking-widest text-brand-muted/80">{children}</h5>
    {right && <p className="text-xs text-brand-muted/75">{right}</p>}
  </div>
);

const Macros = ({ n, off, tight }: { n: Nutrition; off?: boolean; tight?: boolean }) => (
  <div className={tight ? "mt-1" : "mt-2"}>
    <p className={`text-sm font-bold ${off ? "text-brand-muted/75" : green}`}>{Math.round(n[0])} cal</p>
    <div className={`mt-0.5 flex text-sm text-brand-muted/75 [@container_(max-width:330px)]:flex-wrap [@container_(max-width:330px)]:gap-y-0 ${tight ? "gap-2 [@container_(max-width:379px)]:text-xs" : "gap-3"}`}>
      {["protein", "carbs", "fat"].map((word, i) => <span key={word}><span className="font-bold">{Math.round(n[i + 1])}g</span> {word}</span>)}
    </div>
  </div>
);

function SchedulePage({ s, set }: Page) {
  return (
    <>
      <Switch label="Schedule" size="page" value={s.view} onChange={(view) => set({ view })} options={[["daily", "Daily"], ["weekly", "Weekly"]]} />
      {s.view === "daily" ? <Daily s={s} set={set} /> : <Weekly s={s} set={set} />}
    </>
  );
}

const unschedule = (slot: string) => (s: FreshPrep) => ({ slots: s.slots.filter((x) => x.id !== slot) });
const ExpiredLine = ({ s, batch }: { s: FreshPrep; batch: Batch }) => freshness(s, batch) === "expired" && <p className={`mt-1 text-xs font-medium ${red}`}>Expired {short(expires(batch))}. Check it first.</p>;

/** The one thing worth doing now, in the app's order. */
function nextAction(s: FreshPrep): { text: string; cta?: string; tab?: Tab; look: "good" | "warn" | "plain" } | null {
  const has = s.batches.filter((b) => b.left > 0);
  const fresh = has.filter((b) => freshness(s, b) !== "expired");
  const servings = sum(fresh.map((b) => b.left));
  const gone = has.length - fresh.length;
  const soon = fresh.filter((b) => freshness(s, b) === "expiring").length;
  const today = s.slots.filter((x) => x.day === s.day);
  const weekday = s.day - mondayOf(s.day);
  const lastWeek = (weekday === 6 && s.hour >= 17) || (weekday === 0 && s.hour < 13) ? s.ate.filter((d) => d < s.day && d >= s.day - 7).length : 0;
  const soonText = `${many(soon, "meal")} expiring soon: prioritize ${soon === 1 ? "this" : "these"}.`;

  if (today.length && today.every((x) => x.eaten)) {
    if (!fresh.length) return { text: "All done today. Inventory empty. Plan your next batch.", cta: "Plan prep →", tab: "plan", look: "plain" };
    if (servings <= 2) return { text: "On track today. Running low on inventory.", cta: "Plan prep →", tab: "plan", look: "plain" };
    return { text: "All meals eaten today. You're on track.", look: "good" };
  }
  if (gone && soon) return { text: `${many(gone, "meal")} expired: check and toss. ${soonText}`, cta: "View →", tab: "meals", look: "warn" };
  if (gone) return { text: `${many(gone, "meal")} ${gone === 1 ? "has" : "have"} expired. Check ${gone === 1 ? "it" : "them"}, then toss what's gone bad.`, cta: "View →", tab: "meals", look: "warn" };
  if (soon) return { text: soonText, cta: "View →", tab: "meals", look: "warn" };
  if (!fresh.length) return { text: "No meals in inventory. Plan your next prep batch.", cta: "Plan now →", tab: "plan", look: "plain" };
  if (lastWeek >= 3 && !s.plan.length) return { text: lastWeek >= 5 ? "Strong week. Build this week's plan to keep the momentum." : "You stayed on track last week. Ready to plan this week?", cta: "Plan now →", tab: "plan", look: "good" };
  if (!today.length) return { text: `${many(fresh.length, "meal")} ready, none scheduled for today.`, look: "plain" };
  if (s.plan.length) return { text: "Shopping list in progress.", cta: "Continue →", tab: "plan", look: "plain" };
  if (servings <= 2) return { text: "Running low. Plan your next prep soon.", cta: "Plan prep →", tab: "plan", look: "plain" };
  return null;
}

function Daily({ s, set }: Page) {
  const action = nextAction(s);
  const look = action && {
    good: ["border-brand-raised bg-brand-raised", "text-brand-muted/80", `dark:text-[rgb(var(--fp-green))]`],
    warn: ["border-amber-300 bg-amber-100 dark:border-amber-700/25 dark:bg-amber-900/20", "text-amber-800 dark:text-amber-300/80", "font-semibold text-amber-800 dark:text-amber-400"],
    plain: ["border-brand-raised bg-brand-raised dark:border-[#FFC53D]/30 dark:bg-brand-raised/20", "text-brand-muted/80", "dark:text-[#FFCA16]"],
  }[action.look];
  const today = s.slots.filter((x) => x.day === s.day).flatMap((x) => s.batches.find((b) => b.id === x.batch) ?? []);
  const week = s.slots.filter((x) => weekOf(s.day).includes(x.day)).length;
  const gap = Math.max(0, s.target - week);
  const totals = today.map((b) => nutritionOf(b.recipe, b.made)).reduce(add, [0, 0, 0, 0]);

  function eat(x: Slot, b: Batch) {
    set({
      slots: s.slots.map((y) => (y.id === x.id ? { ...y, eaten: true } : y)),
      batches: s.batches.map((y) => (y.id === b.id ? { ...y, left: Math.max(0, y.left - 1) } : y)),
      ate: [...s.ate, s.day],
      undo: { slot: x.id, name: nameOf(b) },
    });
  }

  return (
    <>
      <div className="mb-6">
        <SectionLabel right={say(s.day, { weekday: "long", month: "long", day: "numeric" })}>Today&apos;s Schedule</SectionLabel>
        {action && look && (
          <div role="status" className={`mb-4 flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 ${look[0]}`}>
            <p className={`text-xs leading-relaxed ${look[1]}`}>{action.text}</p>
            {action.cta && <button type="button" onClick={() => set({ tab: action.tab!, planTab: "picks" })} className={`-my-1 shrink-0 py-1 text-xs font-medium ${look[2]}`}>{action.cta}</button>}
          </div>
        )}
        <div className="space-y-3">
          {TIMES.map((time) => {
            const x = s.slots.find((y) => y.day === s.day && y.time === time);
            const b = x && s.batches.find((y) => y.id === x.batch);
            return (
              <div key={time} role="group" aria-label={time} className="overflow-hidden rounded-lg border border-brand-raised/40 bg-brand-surface">
                <p className="bg-brand-raised px-4 py-2.5"><span className="text-sm font-semibold">{time}</span></p>
                {x && b ? (
                  <div className="px-4 py-3">
                    <p className="text-sm font-medium"><span className={x.eaten ? "fpk-struck text-brand-muted/75" : ""}>{nameOf(b)}</span></p>
                    {b.made && <p className="mt-0.5 text-xs text-brand-muted/75">{b.made}</p>}
                    <Macros n={nutritionOf(b.recipe, b.made)} off={x.eaten} />
                    {x.eaten ? <div className="mt-3 flex h-[30px] items-center"><Eaten big /></div> : (
                      <>
                        <ExpiredLine s={s} batch={b} />
                        <div className="mt-3 flex gap-2">
                          <button type="button" onClick={() => eat(x, b)} className={`flex-1 rounded-lg py-1.5 text-xs font-medium ${primary}`}>Mark as Eaten</button>
                          <button type="button" onClick={() => set({ open: { is: "swap", slot: x.id } })} className={`rounded-lg border border-[rgb(var(--fp-slate)/.3)] bg-[rgb(var(--fp-slate)/.2)] px-3 py-1.5 text-xs font-medium ${slateText}`}>Swap</button>
                          <button type="button" aria-label={`Take ${nameOf(b)} off ${time}`} onClick={() => set(unschedule(x.id))} className={`rounded-lg border border-brand-raised/40 px-3 py-1.5 text-xs ${quiet}`}>×</button>
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <button type="button" onClick={() => set({ open: { is: "assign", day: s.day, time } })} className={`w-full px-4 py-3 text-left text-xs ${quiet}`}>+ Assign meal</button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {today.length > 0 && (
        <div className="mb-6">
          <SectionLabel right={`${many(today.length, "meal")} tracked`}>Today&apos;s Nutrition</SectionLabel>
          <div className="flex gap-2 [@container_(max-width:330px)]:gap-1">
            {["calories", "protein g", "carbs g", "fat g"].map((label, i) => {
              const goal = [2100, 130, 220, 70][i];
              return (
                <div key={label} className="flex-1 rounded-lg bg-brand-raised px-2 py-3 text-center [@container_(max-width:330px)]:px-0.5">
                  <p className="text-base font-semibold leading-none">{Math.round(totals[i])}</p>
                  <p className="mt-0.5 text-[10px] leading-none text-brand-muted/75">/ {goal}</p>
                  <p className="mt-1.5 text-[11px] leading-tight text-brand-muted/75">{label}</p>
                  <div aria-hidden="true" className="mt-2 h-1 overflow-hidden rounded-full bg-brand-bg"><div className={`h-full rounded-full ${totals[i] > goal ? "bg-amber-500" : "bg-brand-accent"}`} style={{ width: `${Math.min(100, Math.round((totals[i] / goal) * 100))}%` }} /></div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="mb-6">
        <SectionLabel>This Week</SectionLabel>
        <div className={`mb-2 px-4 py-3 ${card}`}>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs text-brand-muted/75">Meals scheduled</p>
            <p className="text-sm font-semibold">{week}<span className="font-normal text-brand-muted/75"> / {s.target}</span></p>
          </div>
          <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-brand-bg"><div className="h-full rounded-full bg-brand-accent transition-all duration-500" style={{ width: `${Math.min(100, Math.round((week / s.target) * 100))}%` }} /></div>
          <p className={`mt-1.5 text-[11px] leading-[16.5px] ${gap ? "text-brand-muted/75" : green}`}>{gap ? `${gap} more to hit your weekly target` : "Weekly target hit"}</p>
        </div>
        <div className="flex gap-2">
          {([["In inventory", s.batches.filter((b) => b.left > 0).length], ["Eaten this week", s.ate.filter((d) => weekOf(s.day).includes(d)).length]] as const).map(([label, n]) => (
            <div key={label} className={`flex-1 px-3 py-3 ${card}`}>
              <p className="mb-1.5 text-[11px] leading-[16.5px] text-brand-muted/75">{label}</p>
              <p className="text-base font-semibold leading-none">{n}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-2">
        <SectionLabel>Momentum</SectionLabel>
        <div className="flex gap-2">
          {([[streakOf(s), "week streak"], [s.sessions, "prep sessions"]] as const).map(([n, label]) => (
            <div key={label} className={`flex-1 px-3 py-3 text-center ${card}`}>
              <p className="mb-1.5 text-base font-semibold leading-none">{n}</p>
              <p className="text-[11px] leading-tight text-brand-muted/75">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function Weekly({ s, set }: Page) {
  return (
    <>
      <SectionLabel>Weekly Plan</SectionLabel>
      <div className="space-y-4">
        {weekOf(s.day).map((day) => {
          const now = day === s.day;
          const find = (time: Time) => {
            const x = s.slots.find((y) => y.day === day && y.time === time);
            const b = x && s.batches.find((y) => y.id === x.batch);
            return x && b ? { x, b, n: nutritionOf(b.recipe, b.made) } : undefined;
          };
          const calories = sum(TIMES.map((t) => find(t)?.n[0] ?? 0));
          return (
            <div key={day} role="group" aria-label={`${weekday(day)}, ${short(day)}`} className={`overflow-hidden rounded-lg border bg-brand-surface ${now ? "border-brand-accent" : "border-brand-raised/40"}`}>
              <div className="flex items-center justify-between bg-brand-raised px-4 py-2.5">
                <p className={`text-sm font-semibold ${now ? green : ""}`}>{weekday(day)}{now && " · Today"}</p>
                <p className="flex items-center gap-2 text-xs text-brand-muted/75">{calories > 0 && <span className={`font-medium ${green}`}>{Math.round(calories)} cal</span>} <span>{short(day)}</span></p>
              </div>
              <div className="divide-y divide-brand-raised/20">
                {TIMES.map((time) => {
                  const on = find(time);
                  return (
                    <div key={time} className="flex items-center justify-between gap-3 bg-brand-bg/40 px-4 py-3 [@container_(max-width:330px)]:flex-wrap [@container_(max-width:330px)]:gap-y-1">
                      <span className="w-16 shrink-0 text-xs font-medium text-brand-muted/75">{time}</span>
                      {on ? (
                        <div className="flex min-w-0 flex-1 items-center justify-between gap-2 [@container_(max-width:330px)]:basis-full">
                          <div className="min-w-0">
                            <p className="truncate text-sm">{nameOf(on.b)}</p>
                            {on.b.made && <p className="truncate text-xs text-brand-muted/75">{on.b.made}</p>}
                            {!on.x.eaten && <ExpiredLine s={s} batch={on.b} />}
                            <Macros n={on.n} tight />
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            {on.x.eaten ? <Eaten /> : <button type="button" onClick={() => set({ open: { is: "swap", slot: on.x.id } })} className={`rounded-full border border-[rgb(var(--fp-slate)/.3)] bg-[rgb(var(--fp-slate)/.2)] px-2.5 py-1 text-xs font-medium ${slateText}`}>Swap</button>}
                            <button type="button" aria-label={`Take ${nameOf(on.b)} off ${weekday(day)} ${time}`} onClick={() => set(unschedule(on.x.id))} className={`px-2 py-1 text-xs ${quiet}`}>×</button>
                          </div>
                        </div>
                      ) : (
                        <button type="button" onClick={() => set({ open: { is: "assign", day, time } })} className={`flex-1 py-1 text-left text-xs ${quiet}`}>+ Assign meal</button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

/* ── Sheets ── */

function Sheets({ s, set }: Page) {
  const open = s.open;
  const close = () => set({ open: undefined });
  if (!open) return null;

  if (open.is === "recipes") return (
    <Sheet onClose={close}>
      {(id) => (
        <>
          <SheetHead onClose={close}><h4 id={id} className="font-semibold">Add to Plan</h4></SheetHead>
          <div className="fpk-scroll max-h-80 space-y-2 overflow-y-auto p-4">
            {RECIPES.map((r) => {
              const [n, max] = servingOf(r);
              return (
                <button key={r.id} type="button" onClick={() => set((now) => ({ plan: [...now.plan, { id: `new${now.next}`, recipe: r.id, servings: r.serves, picks: {} }], next: now.next + 1, open: undefined, moved: undefined }))} className={`border-brand-muted/15 py-3 ${row}`}>
                  <span className="block text-sm font-medium">{r.name}</span>
                  <span className="mt-0.5 block text-xs text-brand-muted/75">{r.slots ? "1 meal per build" : `Makes ${r.serves} meals`}</span>
                  <Serving n={n} max={max} className="mt-1" />
                </button>
              );
            })}
          </div>
        </>
      )}
    </Sheet>
  );

  if (open.is === "finish") {
    const missing = leftToBuy(s);
    return (
      <Sheet onClose={close} className="p-5">
        {(id) => (
          <>
            <h4 id={id} className="font-semibold">{many(missing.length, "item")} not ticked</h4>
            <p className="mt-1.5 text-sm text-brand-muted/80">Finish if you already have {missing.length === 1 ? "it" : "them"} or can cook without.</p>
            <ul tabIndex={0} aria-label="Not ticked" className="fpk-scroll mt-3 max-h-48 divide-y divide-brand-muted/10 overflow-y-auto rounded-lg border border-brand-muted/15">
              {missing.map((i) => <li key={i.keys[0]} className="px-3 py-2 text-sm">{i.name}</li>)}
            </ul>
            <div className="mt-4 flex gap-2">
              <button type="button" onClick={close} className="min-h-11 flex-1 rounded-lg border border-brand-muted/20 text-sm font-semibold text-brand-muted/80">Keep shopping</button>
              <button type="button" onClick={() => set(finishShopping)} className={`min-h-11 flex-1 rounded-lg text-sm font-semibold ${primary}`}>Finish anyway</button>
            </div>
          </>
        )}
      </Sheet>
    );
  }

  const place = (day: number, time: Time, batch: string) => set((now) => ({ slots: [...now.slots, { id: `new${now.next}`, day, time, batch }], next: now.next + 1, open: undefined }));

  if (open.is === "slots") {
    const b = s.batches.find((x) => x.id === open.batch)!;
    if (freshness(s, b) === "expired" && !open.sure) return (
      <Sheet key="sure" alert onClose={close} className="p-5">
        {(id) => (
          <>
            <h4 id={id} className="font-semibold">{nameOf(b)} expired {short(expires(b))}</h4>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted/80">The date is an estimate: {shelf(b)} days {b.frozen ? "in the freezer" : "in the fridge"} from the day you prepped it. Check the food before you plan to eat it. If you&apos;re not sure, toss it.</p>
            <div className="mt-5 flex gap-2">
              <button type="button" onClick={close} className={`min-h-11 flex-1 rounded-lg text-sm font-semibold ${primary}`}>Don&apos;t schedule</button>
              <button type="button" onClick={() => set({ open: { ...open, sure: true } })} className={`min-h-11 flex-1 rounded-lg border border-red-400/40 text-sm font-semibold ${red}`}>Schedule anyway</button>
            </div>
          </>
        )}
      </Sheet>
    );
    const days = Array.from({ length: 7 }, (_, i) => s.day + i).map((day) => ({ day, times: TIMES.filter((t) => !s.slots.some((x) => x.day === day && x.time === t)) })).filter((d) => d.times.length);
    return (
      <Sheet key="slots" onClose={close} className="!max-h-[78%]">
        {(id) => (
          <>
            <SheetHead onClose={close}>
              <h4 id={id} className="font-semibold">Schedule Meal</h4>
              <p className="mt-0.5 max-w-[220px] truncate text-xs text-brand-muted/75">{nameOf(b)}{b.made && ` · ${b.made}`}</p>
              <Serving n={nutritionOf(b.recipe, b.made)} className="mt-1" />
            </SheetHead>
            <div className="fpk-scroll min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
              {days.map(({ day, times }) => (
                <div key={day} role="group" aria-label={`${weekday(day)}, ${short(day)}`}>
                  <p className={`mb-2 text-brand-muted/75 ${caps}`}>{weekday(day)} · {short(day)}</p>
                  <div className="space-y-1.5">
                    {times.map((t) => <button key={t} type="button" onClick={() => place(day, t, b.id)} className={`flex items-center justify-between border-brand-raised/30 py-2.5 ${row}`}><span className="text-sm">{t}</span><span aria-hidden="true" className="text-xs text-brand-muted/75">+</span></button>)}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </Sheet>
    );
  }

  const swapping = open.is === "swap";
  const free = s.batches.filter((b) => b.left > 0 && freshness(s, b) !== "expired" && unscheduled(s, b) > 0);
  if (swapping) free.sort((a, b) => daysLeft(s, a) - daysLeft(s, b));
  const gone = s.batches.filter((b) => b.left > 0 && freshness(s, b) === "expired").length;
  return (
    <Sheet onClose={close}>
      {(id) => (
        <>
          <SheetHead onClose={close}>
            <h4 id={id} className="font-semibold">{swapping ? "Swap Meal" : "Schedule Meal"}</h4>
            {open.is === "assign" && <p className="mt-0.5 text-xs text-brand-muted/75">{open.time} · {short(open.day)}</p>}
          </SheetHead>
          <div className="fpk-scroll max-h-72 space-y-2 overflow-y-auto p-4">
            {!free.length && <p className="py-4 text-center text-sm text-brand-muted/75">{swapping ? "No available meals." : "No meals available."}</p>}
            {!free.length && gone > 0 && <p className="pb-2 text-center text-xs text-brand-muted/75">{many(gone, "expired meal")} {gone === 1 ? "is" : "are"} not listed. See Ready.</p>}
            {free.map((b) => {
              const soon = swapping && freshness(s, b) === "expiring";
              return (
                <button
                  key={b.id} type="button"
                  onClick={() => (open.is === "swap" ? set({ slots: s.slots.map((x) => (x.id === open.slot ? { ...x, batch: b.id } : x)), open: undefined }) : place(open.day, open.time, b.id))}
                  className={`py-3 ${row} ${soon ? "border-amber-600/40 bg-amber-900/10" : "border-brand-raised/30"}`}
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className="min-w-0">
                      <span className="block text-sm font-medium">{nameOf(b)}</span>
                      {b.made && <span className={`block text-xs text-brand-muted/75 ${swapping ? "truncate" : ""}`}>{b.made}</span>}
                    </span>
                    {swapping && <span className={`shrink-0 text-[11px] font-semibold ${soon ? "text-[#9A5A00] dark:text-amber-400" : "text-brand-muted/75"}`}>{daysLeft(s, b)}d left</span>}
                  </span>
                  <span className={`block text-xs text-brand-muted/75 ${swapping ? "mt-1" : "mt-0.5"}`}>{swapping ? `${b.frozen ? "Frozen" : "Fridge"} · ${many(b.left, "serving")}` : `${unscheduled(s, b)} unscheduled`}</span>
                  <Serving n={nutritionOf(b.recipe, b.made)} className="mt-1" />
                </button>
              );
            })}
          </div>
        </>
      )}
    </Sheet>
  );
}

/* ── The app ── */

/** "Marked Rice Bowl eaten · Undo", for six seconds, or as long as it's being used. */
function UndoBar({ s, set }: Page) {
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!s.undo || held) return;
    const t = setTimeout(() => set({ undo: undefined }), 6000);
    return () => clearTimeout(t);
  }, [s.undo, held, set]);
  function undo() {
    const slot = s.slots.find((x) => x.id === s.undo!.slot);
    setHeld(false);
    set({
      undo: undefined,
      slots: s.slots.map((x) => (x === slot ? { ...x, eaten: false } : x)),
      batches: s.batches.map((b) => (b.id === slot?.batch ? { ...b, left: b.left + 1 } : b)),
      ate: s.ate.slice(0, -1),
    });
  }
  return (
    <div role="status">
      {s.undo && (
        <div onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)} className="fpk-rise absolute inset-x-4 bottom-[5.5rem] z-10 flex items-center gap-3 rounded-xl border border-brand-muted/20 bg-brand-raised py-1.5 pl-4 pr-2 shadow-2xl">
          <span className="flex-1 truncate text-sm">Marked {s.undo.name} eaten</span>
          <button type="button" onClick={undo} className={`min-h-11 px-4 text-sm font-semibold ${green}`}>Undo</button>
        </div>
      )}
    </div>
  );
}

/** FreshPrep on a phone, opened on `start`. `after` sits under the phone and can see and change what's in it. */
export function FreshPrepPhone({ label, start, after }: { label: string; start: FreshPrep; after: (s: FreshPrep, set: (change: Change) => void, reset?: () => void) => ReactNode }) {
  const [s, setState] = useState(start);
  const [run, setRun] = useState(0);
  const [set] = useState(() => (change: Change) => setState((now) => ({ ...now, ...(typeof change === "function" ? change(now) : change) })));
  const page = useRef<HTMLDivElement>(null);
  const pressed = useRef<HTMLElement | null>(null);

  // A new page starts at the top, as does a finished step.
  const at = `${run} ${s.day} ${s.tab} ${s.view} ${s.planTab} ${s.sessions} ${s.moved?.now.length ?? ""}`;
  useEffect(() => { page.current?.scrollTo({ top: 0, behavior: "instant" }); }, [at]);
  // A closed sheet gives the keyboard back to the button that opened it. If that button is gone, to the page.
  useEffect(() => {
    if (s.open) return;
    if (pressed.current && document.activeElement === document.body) (pressed.current.isConnected ? pressed.current : page.current)?.focus({ preventScroll: true });
    pressed.current = null;
  }, [s]);

  const shopping = s.tab === "plan" && s.planTab === "shopping" && shoppingList(s).length > 0;
  const bought = shopping && !leftToBuy(s).length;
  const bar = "border-brand-muted/15 bg-brand-accent text-white dark:bg-brand-raised";
  const corner = "flex min-h-11 min-w-11 flex-col items-center justify-center gap-0.5 px-1 py-0.5";

  return (
    <Phone label={label} after={after(s, set, s === start ? undefined : () => { setState(start); setRun(run + 1); })}>
      <div key={run} className="absolute inset-0" onClickCapture={(e) => { if (!s.open) pressed.current = (e.target as HTMLElement).closest("button"); }}>
        <div className="absolute inset-0" inert={!!s.open}>
          <div ref={page} tabIndex={0} role="group" aria-label="FreshPrep page" className="fpk-scroll absolute inset-0 overflow-y-auto overflow-x-hidden">
            <div className={`flex items-center justify-between border-b px-4 py-3 ${bar}`}>
              <span aria-hidden="true" className={corner}>
                <svg {...LINE} width="18" height="18"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" /></svg>
                <span className="text-[9px] font-medium uppercase leading-none tracking-wide">Alerts</span>
              </span>
              <div className="flex items-center gap-1.5">
                <svg width="22" height="22" viewBox="21 23 66 66" fill="currentColor" aria-hidden="true" className="shrink-0"><Sprout /><path d={BOWL} stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /></svg>
                <h4 className={`text-xl tracking-tight ${display}`}>FreshPrep</h4>
              </div>
              <span aria-hidden="true" className={corner}>
                <svg {...LINE} width="18" height="18"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></svg>
                <span className="text-[9px] font-medium uppercase leading-none tracking-wide">Profile</span>
              </span>
            </div>
            <div key={`${s.tab}${s.view}${s.planTab}`} className="fpk-fade p-6 pb-24">
              {s.tab === "plan" && <PlanPage s={s} set={set} />}
              {s.tab === "prep" && <PrepPage s={s} set={set} />}
              {s.tab === "schedule" && <SchedulePage s={s} set={set} />}
              {s.tab === "meals" && <ReadyPage s={s} set={set} />}
            </div>
          </div>
          {shopping && (
            <button type="button" onClick={() => set(bought ? finishShopping : { open: { is: "finish" } })} className={`absolute inset-x-6 bottom-20 rounded-xl py-3 text-sm font-semibold shadow-lg ${bought ? primary : "border border-brand-muted/20 bg-brand-surface text-brand-muted/80"}`}>Finish Shopping</button>
          )}
          <UndoBar s={s} set={set} />
          <div role="group" aria-label="FreshPrep tabs" className={`fpk-nav absolute inset-x-0 bottom-0 flex border-t ${bar}`}>
            {NAV.map(({ id, label: name, icon }) => {
              const on = id === s.tab;
              const inside = (
                <>
                  <span className={`flex h-8 w-11 items-center justify-center rounded-xl ${on ? "bg-white/20" : ""}`}><svg {...LINE} width="26" height="26">{icon}</svg></span>
                  <span className={`text-[10px] leading-tight ${on ? "font-semibold" : "font-medium"}`}>{name}</span>
                </>
              );
              const look = "flex flex-1 flex-col items-center gap-0.5 py-2";
              return id === "recipes" ? <span key={id} aria-hidden="true" className={look}>{inside}</span> : <button key={id} type="button" aria-current={on ? "page" : undefined} onClick={() => set({ tab: id, ...(id !== s.tab && { prepped: undefined }) })} className={look}>{inside}</button>;
            })}
          </div>
        </div>
        <Sheets s={s} set={set} />
      </div>
    </Phone>
  );
}

/** The line under the phone: what to try, or what just happened. */
export const Caption = ({ children }: { children: ReactNode }) => <p aria-live="polite" className="mb-3 text-sm leading-snug text-site-secondary">{children}</p>;
