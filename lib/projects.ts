// One source of truth for the Home cards and the /work/[slug] snapshot pages.
// Screenshots live in public/work/ (mock-ups designed from each app's real UI).

export type ProjectSlug = "freshprep" | "makeperfect" | "brobot";

export type Screen = { src: string; alt: string };

export type Step = { title: string; body: string; screen: Screen };

export type Decision = { title: string; body: string; tradeoff: string };

export type Project = {
  slug: ProjectSlug;
  name: string;
  /** Tailwind color key: fp, mp or bb */
  color: "fp" | "mp" | "bb";
  tagline: string;
  summary: string;
  tags: string[];
  meta: { label: string; value: string }[];
  problem: { headline: string; body: string };
  insight: string;
  steps: Step[];
  decisions: Decision[];
  status: { headline: string; points: string[] };
  caseStudy: string | null;
  screens: Screen[];
};

const shot = (file: string, alt: string): Screen => ({ src: `/work/${file}.png`, alt });

const FP = {
  ready: shot("freshprep-ready", "FreshPrep's Ready screen: meals in inventory with freshness bars and a 'Covered through Thursday' banner"),
  today: shot("freshprep-today", "FreshPrep's Today view: the week strip, today's lunch and dinner, and weekly progress"),
  done: shot("freshprep-prep-done", "FreshPrep after a prep session: 13 servings added and a prompt to schedule them"),
};
const MP = {
  home: shot("makeperfect-home", "MakePerfect home: weekly momentum, a week strip, and today's Morning Guitar routine"),
  session: shot("makeperfect-session", "MakePerfect during a session: a rep counter at target and a required status choice"),
  rank: shot("makeperfect-rank", "MakePerfect after a session: ranked up to Bronze in Guitar with a summary of each exercise"),
};
const BB = {
  chat: shot("brobot-chat", "Brobot chat: the coach negotiates a tired user from 30 minutes down to 15"),
  routine: shot("brobot-routine", "Brobot's routine ticket: Push Day trimmed to a 15 minute version"),
  streak: shot("brobot-streak", "Brobot after a workout: a 5 day streak celebration"),
};

export const PROJECTS: Project[] = [
  {
    slug: "freshprep",
    name: "FreshPrep",
    color: "fp",
    tagline: "Meal prep fails after cooking, not before it.",
    summary:
      "A meal prep system for the week after cooking: what you made, what's still fresh, and what to eat when.",
    tags: ["Android", "Working product", "Retention"],
    meta: [
      { label: "Role", value: "Solo: research, product, design, build" },
      { label: "Platform", value: "Android (Capacitor), mobile-first web" },
      { label: "Focus", value: "Day-30 retention" },
    ],
    problem: {
      headline: "The plan falls apart by Wednesday.",
      body:
        "People cook on Sunday, then lose track of what they made, how much is left and whether it's still safe. Food apps cover what to cook. Nothing covers the week after.",
    },
    insight: "The unit of value isn't the recipe. It's the prepped batch.",
    steps: [
      {
        title: "Prep once, log it automatically",
        body: "Finishing a prep session adds every batch to inventory with its servings and shelf life. No typing.",
        screen: FP.done,
      },
      {
        title: "See what's ready and what's expiring",
        body: "Freshness bars and status pills show what to eat first. Expired meals never show up for scheduling.",
        screen: FP.ready,
      },
      {
        title: "Know the week is covered",
        body: "Meals land on days, and the app answers the real question: \"Covered through Thursday.\"",
        screen: FP.today,
      },
    ],
    decisions: [
      {
        title: "Coverage language over inventory counts",
        body: "\"Covered through Thursday\" instead of \"5 meals remaining\". People want confidence, not arithmetic.",
        tradeoff: "Clarity vs. precision",
      },
      {
        title: "No auto-fill calendar",
        body: "People decide which meal goes where after cooking. A schedule that guesses wrong erodes trust in the whole thing.",
        tradeoff: "Automation vs. control",
      },
      {
        title: "No account, data stays on the device",
        body: "Nothing stands between installing and using it. Sync can wait until the core loop proves itself.",
        tradeoff: "Offline-first vs. sync",
      },
    ],
    status: {
      headline: "Built solo and working on Android.",
      points: [
        "Designed around the 7% Day-30 retention typical of health apps (Adjust, 2023)",
        "Eight documented product decisions, each with its tradeoff",
        "Interactive demos of four core flows in the case study",
      ],
    },
    caseStudy: "/projects/freshprep",
    screens: [FP.ready, FP.today, FP.done],
  },
  {
    slug: "makeperfect",
    name: "MakePerfect",
    color: "mp",
    tagline: "Showing up is solved. Getting better isn't.",
    summary:
      "Structured practice for people who already show up but still aren't improving. Any skill, one system.",
    tags: ["Web + Android", "Working product", "Activation"],
    meta: [
      { label: "Role", value: "Solo: research, product, design, build" },
      { label: "Platform", value: "Web and Android" },
      { label: "Focus", value: "First session to week three" },
    ],
    problem: {
      headline: "Practice drifts toward what's comfortable.",
      body:
        "Without a plan, the exercises that matter get skipped and a full session looks the same as a half one. Habit trackers count attendance, not improvement.",
    },
    insight: "Tracking is not the same as structure.",
    steps: [
      {
        title: "Start from a plan, not a blank page",
        body: "Routines name the exercises and the targets before you sit down. Starter packs handle day one.",
        screen: MP.home,
      },
      {
        title: "Log honestly, one thumb",
        body: "Big counter buttons for reps, and a required status for every exercise: complete, partial or rescheduled.",
        screen: MP.session,
      },
      {
        title: "Earn visible progress",
        body: "Mastery ranks reward finished routines, not minutes logged, so week three still feels like it's adding up.",
        screen: MP.rank,
      },
    ],
    decisions: [
      {
        title: "Routine-first model",
        body: "You can't start a session without a routine. The plan has to exist before the practice does.",
        tradeoff: "Structure vs. flexibility",
      },
      {
        title: "Status required, no default",
        body: "A required choice produces an honest log. An optional field produces a field that gets skipped.",
        tradeoff: "Friction vs. signal quality",
      },
      {
        title: "Mastery ranks replaced XP",
        body: "XP rewards time logged. Ranks reward finishing routines, the behavior actually worth reinforcing.",
        tradeoff: "Intrinsic motivation vs. gamification",
      },
    ],
    status: {
      headline: "Built solo, with web and Android builds.",
      points: [
        "Designed around the 3% Day-30 retention typical of education apps (AppsFlyer, 2022)",
        "Works for any skill: the user brings the domain, the app brings the structure",
        "Interactive demos of onboarding, sessions and progress in the case study",
      ],
    },
    caseStudy: "/projects/skilltrainer",
    screens: [MP.home, MP.session, MP.rank],
  },
  {
    slug: "brobot",
    name: "Brobot",
    color: "bb",
    tagline: "Never zero.",
    summary:
      "A workout coach that texts you at gym time and negotiates you into it, from 30 minutes down to 10, never zero.",
    tags: ["Android", "AI product", "Habit loop"],
    meta: [
      { label: "Role", value: "Solo: product, prompt design, build" },
      { label: "Platform", value: "Android, replies written by Claude" },
      { label: "Focus", value: "Turning a skip into a short workout" },
    ],
    problem: {
      headline: "Most workouts are lost to one excuse.",
      body:
        "Reminders are easy to swipe away, and \"I'm tired\" ends the day. The real choice isn't a full workout or nothing. It's a shorter workout or nothing.",
    },
    insight: "A smaller workout beats a skipped one, so the coach negotiates instead of nags.",
    steps: [
      {
        title: "It reaches out, then negotiates",
        body: "A check-in lands Monday to Thursday at 4:45 PM. Every excuse gets an answer and a smaller offer: 30, 20, 15, 10 minutes.",
        screen: BB.chat,
      },
      {
        title: "It trims the plan to fit",
        body: "Today's routine arrives as a ticket, cut down to the time you agreed on. A real reason like being sick gets a no-guilt rest day.",
        screen: BB.routine,
      },
      {
        title: "It celebrates the streak",
        body: "Finishing keeps the streak alive, and the next routine in your rotation moves up.",
        screen: BB.streak,
      },
    ],
    decisions: [
      {
        title: "One text thread, not a dashboard",
        body: "The whole app is a conversation, because a message from a coach is harder to ignore than a badge.",
        tradeoff: "Simplicity vs. browsability",
      },
      {
        title: "A floor of 10 minutes",
        body: "The coach can come down, but never to zero. The habit matters more than the length of any one workout.",
        tradeoff: "Flexibility vs. consistency",
      },
      {
        title: "Skipped days never lose a routine",
        body: "Routines move forward only when you finish one, so a missed day costs nothing but the day.",
        tradeoff: "Strict plan vs. forgiveness",
      },
    ],
    status: {
      headline: "Working Android build. Case study in progress.",
      points: [
        "Coaching replies come from Claude, shaped by a personality prompt",
        "Notifications cover the two weeks ahead, even while the app is closed",
        "Unresolved days are logged as rest days at 7 PM",
      ],
    },
    caseStudy: null,
    screens: [BB.chat, BB.routine, BB.streak],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
