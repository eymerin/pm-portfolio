// One source of truth for the Home cards and the /work/[slug] snapshot pages.
// Screenshots live in public/work/ (mock-ups designed from each app's real UI). UserBase and Hub
// screens were captured from the apps running locally, on simulated and made-up data.

export type ProjectSlug = "freshprep" | "makeperfect" | "brobot" | "userbase" | "hub" | "no-trouble" | "privacy";

/** srcDark: optional capture of the app in dark mode, shown when the visitor uses dark mode. */
export type Screen = { src: string; alt: string; srcDark?: string };

export type Step = { title: string; body: string; screen: Screen };

export type Decision = { title: string; body: string; tradeoff: string };

export type Project = {
  slug: ProjectSlug;
  name: string;
  /** Tailwind color key and page theme (see app/globals.css) */
  color: "fp" | "mp" | "bb" | "ub" | "hb" | "nt";
  /** What it is, in one plain line, for the Home list. */
  line: string;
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
  /** The app's own address, when anyone can open it. */
  live?: string;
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
  ready: shot("freshprep-ready-v4", "FreshPrep's Ready screen: meal, serving and unscheduled counts above meals sorted by urgency, with an expiring Protein Hummus Plate first", true),
  today: shot("freshprep-today-v4", "FreshPrep's Schedule: an expiring-meal alert, lunch marked eaten, and dinner ready to mark", true),
  done: shot("freshprep-prep-done-v4", "FreshPrep after logging prep: meals ready, how far they cover the week, and a prompt to schedule them", true),
};
const MP = {
  home: shot("makeperfect-home-v3", "MakePerfect home: a half-finished Weekend Songs session to resume, 7 of 10 planned sessions done this week, and today's routine marked done"),
  session: shot("makeperfect-session-v3", "MakePerfect during a session: big rep and set counters beside a target that fills as exercises finish, the exercise marked Done, and a practice note"),
  rank: shot("makeperfect-rank-v3", "MakePerfect Progress: sessions per week, then ranks for Basketball, Spanish and Guitar with the sessions left to the next one"),
};
const BB = {
  chat: shot("brobot-chat", "Brobot chat: he cheers a tired user on and talks them from 30 minutes down to 15"),
  writes: shot("brobot-writes-v2", "Brobot writes an Upper body blast routine on request, with home and gym versions ready to save"),
  reminders: shot("brobot-reminders-v3", "Brobot's evening reminders: supplements marked done at 8:03 PM, then a 10:30 PM bedtime nudge"),
};
const UB = {
  funnels: shot("userbase-funnels", "UserBase's Funnels view for a simulated FreshPrep run: the steps of marking a meal eaten and scheduling a meal, under a banner that says the data is simulated", true),
  decide: shot("userbase-decide", "UserBase's Decide view: a box for describing a change to the app, a button to simulate 4 weeks, and the decisions already tried on FreshPrep", true),
  overview: shot("userbase-overview", "UserBase's Overview: simulated users, return rates and daily active users for a FreshPrep run, under a banner that says the data is simulated", true),
};
const HB = {
  today: shot("hub-today-v3", "The Hub's Today screen with sample data: Push day from Brobot is next, above calories left, a FreshPrep dinner, a habit and MakePerfect practice in one list"),
  habits: shot("hub-habits-v3", "The Hub's Habits screen with sample data: two habits with their last 7 days as dots, and a Brobot reminder below them"),
  progress: shot("hub-progress-v3", "The Hub's Progress screen with sample data: workouts, practice sessions and meals eaten this week against each app's own targets"),
};
const PV = {
  sharing: shot("privacy-sharing", "The Hub's Your apps screen: FreshPrep open to show what it shares, asking to confirm before it stops sharing"),
  data: shot("privacy-data", "The Hub's Your data screen: save a full backup or a spreadsheet, or type DELETE to delete everything"),
  lock: shot("privacy-lock", "The Hub's Settings with the lock turned on. It locks a minute after you leave"),
};
const NT = {
  message: shot("no-trouble-message", "No Trouble with a made-up customer email pasted in: it suggests the Emails going to spam workflow and quotes the sentence about junk folders"),
  session: shot("no-trouble-session", "A No Trouble session on ticket #20417: two of four domain checks ticked, beside a ranked list of likely causes"),
  report: shot("no-trouble-report", "No Trouble's escalation report, ready to copy as plain text, Markdown or JSON, beside the questions already answered"),
};

export const PROJECTS: Project[] = [
  {
    slug: "freshprep",
    name: "FreshPrep",
    color: "fp",
    line: "Keeps track of the meals you prepped: what's ready, what's still fresh, what to eat when.",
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
        body: "Freshness bars and status pills show what to eat first. When you fill a day, expired meals aren't offered.",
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
        body: "After a prep session the app says \"Covered through Sunday.\" The counts wait on the Ready screen for when you're choosing what to eat.",
        tradeoff: "Clarity vs. precision",
      },
      {
        title: "No auto-fill calendar",
        body: "People decide which meal goes where after cooking. A schedule that guesses wrong erodes trust in the whole thing.",
        tradeoff: "Automation vs. control",
      },
      {
        title: "No account needed",
        body: "Your food and plans live on the phone, so you can start right after installing. Connecting to the Hub is optional.",
        tradeoff: "Easy start vs. sync",
      },
    ],
    status: {
      headline: "Built solo and working on Android.",
      points: [
        "There's no data from other users yet, so there are no results to report",
        "Measured and improved: creating a recipe went from 26 taps to 19",
        "Four working demos in the case study, with no sign-up",
      ],
    },
    caseStudy: "/projects/freshprep",
    screens: [FP.ready, FP.today, FP.done],
  },
  {
    slug: "makeperfect",
    name: "MakePerfect",
    color: "mp",
    line: "Practice sessions for any skill, planned before you start and logged honestly.",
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
        body: "A timer or rep counter for each exercise. One tap saves it as done, partial or skipped, so the log shows what really happened.",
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
        title: "Every exercise gets a status",
        body: "Done, partial or skipped. The main button says which one it will save, so moving on takes one tap and the log stays honest.",
        tradeoff: "Speed vs. honest data",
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
        "There's no data from other users yet, so there are no results to report",
        "Works for any skill: the user brings the domain, the app brings the structure",
        "Four working demos in the case study, with no sign-up",
      ],
    },
    caseStudy: "/projects/skilltrainer",
    screens: [MP.home, MP.session, MP.rank],
  },
  {
    slug: "brobot",
    name: "Brobot",
    color: "bb",
    line: "A robot buddy who texts you at gym time and bargains hard for your best.",
    tagline: "Always in your corner. Hard to talk down.",
    summary:
      "Brobot texts you at gym time, cheers for your best, and bargains hard to help you reach it. He's happy to help any time: he writes your workouts, and reminds you to take your supplements and get to bed on time.",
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
    insight: "People do more for a friend who believes they can, so Brobot always asks for your best and is always glad to help.",
    steps: [
      {
        title: "He checks in and drives a hard bargain",
        body: "A text lands at gym time, and he opens at the full 30 minutes. When you waver, he makes a real case for you before each step down: 20, 15, then 10.",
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
        title: "Tough, but on your side",
        body: "Brobot pushes because he thinks you can do it. He argues with the excuse and never insults the person. Guilt gets the notifications muted.",
        tradeoff: "Warmth vs. pressure",
      },
      {
        title: "A floor of 10 minutes",
        body: "Ten is the lowest he'll offer, because he thinks you have at least that in you. If 5 is truly all you have, he's all in on 5. Showing up counts.",
        tradeoff: "Flexibility vs. consistency",
      },
      {
        title: "Self-care beyond the gym",
        body: "Supplements, bedtime or anything else you want a nudge on lives in the same chat, in the same voice, so one friend has your back all day.",
        tradeoff: "Focus vs. breadth",
      },
    ],
    status: {
      headline: "Built solo and working on Android.",
      points: [
        "Brobot's replies come from Claude, shaped by a wholesome gym-bro personality prompt",
        "Check-ins and reminders are scheduled two weeks ahead, even while the app is closed",
        "Skipped days never lose a routine: the next one moves up only when you finish",
      ],
    },
    caseStudy: "/projects/brobot",
    screens: [BB.chat, BB.writes, BB.reminders],
  },
  {
    slug: "userbase",
    name: "UserBase",
    color: "ub",
    line: "Simulates thousands of people using an app, so I can practice product decisions.",
    tagline: "A practice ground for product decisions.",
    summary:
      "UserBase learns an app, simulates thousands of people using it for weeks, and hands me the data a PM works from. Every number it produces is simulated and labeled that way.",
    tags: ["Personal tool", "AI product", "Simulation"],
    meta: [
      { label: "Role", value: "Solo: product, design, build" },
      { label: "Platform", value: "Python engine, web workspace" },
      { label: "Focus", value: "Practicing product decisions" },
    ],
    problem: {
      headline: "Real data never comes with the answers.",
      body:
        "You read the funnel, pick a cause and ship a fix, and you rarely find out whether you read it right. UserBase plants a cause in the simulated data and keeps it hidden, so I can check my conclusion against it.",
    },
    insight: "Practice only works if you can find out you were wrong.",
    steps: [
      {
        title: "It learns the app itself",
        body: "UserBase reads the code, then opens the app in a sealed test mode and tries each task as a new user would. FreshPrep was the second app it learned, after Brobot. It finished 11 of 12 tasks there.",
        screen: UB.funnels,
      },
      {
        title: "It compares two versions",
        body: "I give it two versions of an app, or describe a change in a sentence. The same simulated people live through both, and the report shows who does better, who does worse and what it couldn't simulate.",
        screen: UB.decide,
      },
      {
        title: "I work the data in one place",
        body: "The workspace has funnels, retention, feedback, A/B reports and interviews with simulated users. On a challenge run I write up my findings and get them scored before I see the hidden answer.",
        screen: UB.overview,
      },
    ],
    decisions: [
      {
        title: "Always labeled as simulated",
        body: "Every page of the workspace carries a banner saying the data isn't real usage. UserBase is for practice. It doesn't replace research with real users.",
        tradeoff: "Speed vs. real evidence",
      },
      {
        title: "Learn only what changed",
        body: "Version B is version A plus its changes, never learned again from scratch. Everything else stays identical, so a difference in the results comes from the feature.",
        tradeoff: "Isolation vs. a fresh look",
      },
      {
        title: "List what it can't see",
        body: "Some changes, like a new screen layout, don't fit the simulation. Each report lists what was left out, so a flat result isn't mistaken for proof that a change does nothing.",
        tradeoff: "Clean answers vs. honest ones",
      },
    ],
    status: {
      headline: "Working, with two of my apps learned.",
      points: [
        "Brobot and FreshPrep are learned, and the workspace runs on my own computer",
        "Simulated result, not real usage: a FreshPrep reminder before food expires raised prepped meals eaten by 2.1% among about 3,000 simulated people (1.3% to 4.5% when the simulation is rerun with different guesses). It also led 3.5% to turn notifications off (1.7% to 9.2%). A second idea changed a screen, which the simulation can't test",
        "Brobot's results need a fresh run, so I'm not quoting them here",
      ],
    },
    caseStudy: null,
    device: "desktop",
    screenNote: "Simulated data. These screens show 5,000 simulated FreshPrep users, not real usage.",
    screens: [UB.overview, UB.funnels, UB.decide],
  },
  {
    slug: "hub",
    name: "Hub",
    color: "hb",
    line: "Your whole day from four apps, in one list.",
    tagline: "Your whole day, from every app, in one list.",
    summary:
      "One screen for the workouts, meals, practice and habits that live in four other apps. It shows what's next, then opens the right app to do it.",
    tags: ["Personal tool", "Working build", "Integrations"],
    meta: [
      { label: "Role", value: "Solo: product, design, build" },
      { label: "Platform", value: "Android and web, Supabase backend" },
      { label: "Focus", value: "Connecting apps that still work alone" },
    ],
    problem: {
      headline: "Each app knows one part of the day.",
      body:
        "Workouts are in Brobot, practice is in MakePerfect and meals are in FreshPrep. Each does its own job well, but finding out what's left today means opening all three.",
    },
    insight: "The Hub tracks. The apps act.",
    steps: [
      {
        title: "See what's next",
        body: "Today puts every app's plan in one list, in time order, with each thing shown once. Tap a row and the app it belongs to opens.",
        screen: HB.today,
      },
      {
        title: "Keep habits that survive a bad day",
        body: "Habits and Brobot's reminders sit together. One missed day shows as a miss and doesn't end the run. Two in a row do.",
        screen: HB.habits,
      },
      {
        title: "Look back once a week",
        body: "Progress sets workouts, practice and meals against the targets already set in each app, so there's nothing to enter twice.",
        screen: HB.progress,
      },
    ],
    decisions: [
      {
        title: "Apps connect to the Hub, never to each other",
        body: "Send a recipe from Recipe Swipe and the Hub passes it to FreshPrep. Each app has one connection to look after.",
        tradeoff: "One hub vs. direct links",
      },
      {
        title: "Sending twice is safe",
        body: "An event gets the same ID every time it's sent. A retry or a reinstall can't count the same workout twice.",
        tradeoff: "Rules up front vs. cleanup later",
      },
      {
        title: "No early patterns",
        body: "Mood comparisons wait for three weeks of data. Even then, the screen says they describe the days and don't show that one thing caused the other.",
        tradeoff: "Early insight vs. false signals",
      },
    ],
    status: {
      headline: "Built. My own data is just starting.",
      points: [
        "Today, habits, weight, weekly progress, rewards and three home screen widgets are built",
        "All four apps connect with one sign-in. Sending with an app closed is built and being tried on my phone",
        "It's a personal tool with one user, me. My own history is just starting, so there are no results to share yet",
      ],
    },
    caseStudy: "/projects/hub",
    screenNote: "Sample data. The names and numbers on these screens are made up.",
    screens: [HB.today, HB.habits, HB.progress],
  },
  {
    slug: "no-trouble",
    name: "No Trouble",
    color: "nt",
    line: "Guided troubleshooting that gives support agents the next question to ask.",
    tagline: "The hard part of a ticket is knowing what to ask.",
    summary:
      "Guided troubleshooting for support agents. Paste what the customer wrote, answer one question at a time, and finish with a fix or a report engineering can use.",
    tags: ["Web", "Live", "Support tools"],
    meta: [
      { label: "Role", value: "Solo: product, design, build" },
      { label: "Platform", value: "Web, runs in the browser" },
      { label: "Focus", value: "Asking the right question first" },
    ],
    problem: {
      headline: "The best agents carry the checklist in their heads.",
      body:
        "Support teams cover many products that can fail in many ways. What to ask and what to rule out lives with senior agents, or in long wiki pages nobody opens mid-call. New agents guess, and customers get asked the same thing twice.",
    },
    insight: "An escalation is a handoff. It should arrive complete.",
    steps: [
      {
        title: "Start from the customer's words",
        body: "Paste the message and it suggests the workflows that fit, quoting the sentence that points to each. This runs in the browser, so the message is never sent anywhere.",
        screen: NT.message,
      },
      {
        title: "Ask one thing at a time",
        body: "Each step is a question or a short checklist. Every answer re-ranks the likely causes, and going back undoes its effect.",
        screen: NT.session,
      },
      {
        title: "Hand over everything",
        body: "If it can't be fixed, the report asks for what engineering needs and adds the questions, checks and notes so far.",
        screen: NT.report,
      },
    ],
    decisions: [
      {
        title: "A small model, not an AI service",
        body: "Customer messages are private. A model small enough to run on the page costs nothing to use and keeps the message there. It can only suggest workflows it was taught.",
        tradeoff: "Privacy vs. range",
      },
      {
        title: "Say nothing when unsure",
        body: "If no workflow clearly fits, it says so and offers a few general questions. A confident wrong answer costs an agent more time than no answer.",
        tradeoff: "Coverage vs. trust",
      },
      {
        title: "No rankings before ten sessions",
        body: "The Insights page waits until there's enough to compare. One bad afternoon shouldn't make a workflow look broken.",
        tradeoff: "Early answers vs. noise",
      },
    ],
    status: {
      headline: "Live, and free to try.",
      points: [
        "30 workflows across 13 areas, plus triage, and 65 common errors explained",
        "On 87 test problems it hadn't seen, the right workflow came first 80 times. I had AI write the test messages, so real ones will be harder",
        "No accounts yet: workflows and sessions stay in one browser, so teams can't share them",
      ],
    },
    caseStudy: "/projects/no-trouble",
    live: "https://no-trouble.vercel.app",
    device: "desktop",
    screenNote: "The customer, ticket and domain are made up.",
    screens: [NT.message, NT.session, NT.report],
  },
];

/** Has its own pages and share picture, but isn't on Home's list. To add it there, move it into PROJECTS above, after Hub,
 *  and check Home's count of products: this is work across five apps, not a seventh one. */
const PRIVACY: Project = {
  slug: "privacy",
  name: "Privacy Controls",
  color: "ub",
  line: "See what each app shares, stop any of them, and take or delete your data.",
  tagline: "Connected apps, with you in charge.",
  summary:
    "The privacy and security controls across my five connected apps. See what each one shares, stop any of them with a switch, and take your data or delete it.",
  tags: ["Across five apps", "Security", "Privacy"],
  meta: [
    { label: "Role", value: "Solo: product, design, build" },
    { label: "Platform", value: "Android and web, Supabase backend" },
    { label: "Focus", value: "Control people can see and use" },
  ],
  problem: {
    headline: "Connecting apps usually means sharing everything.",
    body:
      "One button connects it all. After that, it's hard to see who can read what, and harder to take it back.",
  },
  insight: "Give each app a key to its own room.",
  steps: [
    {
      title: "See what's shared, and stop it",
      body: "Every app has a line that says what it sends and a switch to stop it. The app keeps working on its own.",
      screen: PV.sharing,
    },
    {
      title: "Take your data, or delete it",
      body: "Save every record as a file. Deleting says what goes and what stays before you confirm.",
      screen: PV.data,
    },
    {
      title: "Lock it on your phone",
      body: "An optional lock uses the phone's fingerprint, face or PIN, and gives you a minute before it asks.",
      screen: PV.lock,
    },
  ],
  decisions: [
    {
      title: "A limited sign-in for each app",
      body: "An app works with its own records. Features that cross apps take longer, because each needs its own agreed answer.",
      tradeoff: "Safety vs. speed to build",
    },
    {
      title: "Rules in the database",
      body: "The data checks who's asking on every request. It's slower to change than a screen, and it covers every screen.",
      tradeoff: "Certainty vs. flexibility",
    },
    {
      title: "Stopping isn't deleting",
      body: "Turning an app off keeps what it already sent. Deleting is its own step, so nobody loses history by accident.",
      tradeoff: "Clear steps vs. fewer steps",
    },
  ],
  status: {
    headline: "The core is live. A few parts are waiting.",
    points: [
      "Live: separate rows for each person, limits for each app, the sharing switch and deleting all data",
      "Built and not live yet: deleting a Hub account, and new daily limits for Brobot's chat",
      "One user today, me, so there are no results to report",
    ],
  },
  caseStudy: "/projects/privacy",
  screenNote: "Sample data, on screens rebuilt from the app for this site's demos.",
  screens: [PV.sharing, PV.data, PV.lock],
};

/** Every project with pages, in the order "Next project" goes through them. */
export const ALL_PROJECTS: Project[] = [...PROJECTS, PRIVACY];

export const getProject = (slug: string) => ALL_PROJECTS.find((p) => p.slug === slug);
