// One source of truth for the Home cards and the /work/[slug] snapshot pages.
// Screenshots live in public/work/ (mock-ups designed from each app's real UI). UserBase and Hub
// screens were captured from the apps running locally, on simulated and made-up data.

export type ProjectSlug = "freshprep" | "makeperfect" | "brobot" | "userbase" | "hub";

/** srcDark: optional capture of the app in dark mode, shown when the visitor uses dark mode. */
export type Screen = { src: string; alt: string; srcDark?: string };

export type Step = { title: string; body: string; screen: Screen };

export type Decision = { title: string; body: string; tradeoff: string };

export type Project = {
  slug: ProjectSlug;
  name: string;
  /** Tailwind color key and page theme (see app/globals.css) */
  color: "fp" | "mp" | "bb" | "ub" | "hb";
  tagline: string;
  summary: string;
  tags: string[];
  meta: { label: string; value: string }[];
  problem: { headline: string; body: string };
  insight: string;
  steps: Step[];
  decisions: Decision[];
  status: { headline: string; points: string[] };
  /** A link, "soon" while one is being written, or null when none is planned. */
  caseStudy: string | "soon" | null;
  /** Frame for the screenshots. Desktop ones are 960 x 660. Default: phone. */
  device?: "phone" | "desktop";
  /** Shown beside the screenshots, for screens holding simulated or sample data. */
  screenNote?: string;
  screens: Screen[];
};

const shot = (file: string, alt: string, hasDark = false): Screen => ({
  src: `/work/${file}.png`,
  alt,
  ...(hasDark ? { srcDark: `/work/${file}-dark.png` } : {}),
});

const FP = {
  ready: shot("freshprep-ready-v3", "FreshPrep's Ready screen: meal, serving and unscheduled counts above meals sorted by urgency, with an expiring Protein Hummus Plate first", true),
  today: shot("freshprep-today-v3", "FreshPrep's Schedule: an expiring-meal alert, lunch marked eaten, and dinner ready to mark", true),
  done: shot("freshprep-prep-done-v3", "FreshPrep after logging prep: meals ready, how far they cover the week, and a prompt to schedule them", true),
};
const MP = {
  home: shot("makeperfect-home-v2", "MakePerfect home: a Strong Week banner, one session to Bronze in Guitar, the week strip, and today's routines"),
  session: shot("makeperfect-session-v2", "MakePerfect during a session: an exercise timer running, the status marked Complete, and a practice note"),
  rank: shot("makeperfect-rank-v2", "MakePerfect after a session: Bronze rank in Guitar with a summary of each exercise"),
};
const BB = {
  chat: shot("brobot-chat", "Brobot chat: he cheers a tired user on and talks them from 30 minutes down to 15"),
  writes: shot("brobot-writes", "Brobot writes an Upper body blast routine on request, with home and gym versions ready to save"),
  reminders: shot("brobot-reminders-v2", "Brobot's evening reminders: supplements marked done at 8:03 PM, then a 10:30 PM bedtime nudge"),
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
        title: "Plan the week around what expires",
        body: "Meals land on days, an alert flags what to eat first, and each one gets marked eaten as the week goes.",
        screen: FP.today,
      },
    ],
    decisions: [
      {
        title: "Coverage first, counts second",
        body: "After a prep session the app says \"Covered through Sunday,\" not \"4 meals remaining.\" The counts wait on the Ready screen for when you're choosing what to eat.",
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
        body: "A timer or rep counter for each exercise, and a required status before moving on: complete or partial, or rescheduled where the routine allows it.",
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
    tagline: "Your endlessly optimistic accountability buddy.",
    summary:
      "Brobot texts you at gym time, cheers you past every excuse, and writes your workouts for you. He'll also remind you to take your supplements and get to bed on time, because Brobot cares about your self-care.",
    tags: ["Android", "AI product", "Accountability"],
    meta: [
      { label: "Role", value: "Solo: product, personality design, build" },
      { label: "Platform", value: "Android, replies written by Claude" },
      { label: "Focus", value: "Showing up for yourself, every day" },
    ],
    problem: {
      headline: "Willpower runs out. Good friends don't.",
      body:
        "Reminders are easy to swipe away, and \"I'm tired\" ends the day. Workouts, sleep and supplements all slip the same way: nobody's in your corner when it counts.",
    },
    insight: "People show up for a friend who believes in them, so Brobot cheers instead of nags.",
    steps: [
      {
        title: "He checks in and hypes you up",
        body: "A text lands at gym time. Every excuse gets a cheerful answer and a smaller offer: 30, 20, 15, then 10 minutes. Never zero.",
        screen: BB.chat,
      },
      {
        title: "He writes the workout",
        body: "Ask and Brobot writes a routine, with home and gym versions, ready to save to your rotation. Each day's ticket is trimmed to the time you agreed on. Feeling sick? Rest day, no guilt.",
        screen: BB.writes,
      },
      {
        title: "He celebrates, then tucks you in",
        body: "Every finished workout keeps the streak alive. At night he's back to remind you about your supplements and bedtime, because recovery counts too.",
        screen: BB.reminders,
      },
    ],
    decisions: [
      {
        title: "A buddy, not a drill sergeant",
        body: "Brobot is relentlessly wholesome. Encouragement keeps people coming back. Guilt gets the notifications muted.",
        tradeoff: "Warmth vs. pressure",
      },
      {
        title: "A floor of 10 minutes",
        body: "He'll happily come down, but never to zero. The habit matters more than the length of any one workout.",
        tradeoff: "Flexibility vs. consistency",
      },
      {
        title: "Self-care beyond the gym",
        body: "Supplements, bedtime or anything else you want a nudge on lives in the same chat, in the same voice, so one friend has your back all day.",
        tradeoff: "Focus vs. breadth",
      },
    ],
    status: {
      headline: "Working Android build. Case study in progress.",
      points: [
        "Brobot's replies come from Claude, shaped by a wholesome gym-bro personality prompt",
        "Check-ins and reminders are scheduled two weeks ahead, even while the app is closed",
        "Skipped days never lose a routine: the next one moves up only when you finish",
      ],
    },
    caseStudy: "soon",
    screens: [BB.chat, BB.writes, BB.reminders],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
