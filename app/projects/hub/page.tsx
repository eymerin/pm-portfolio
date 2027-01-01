import type { Metadata } from "next";
import Link from "next/link";
import AppMark from "@/components/ui/AppMark";
import Reveal from "@/components/ui/Reveal";
import { CONTACT } from "@/lib/contact";
import { IconArrowLeft, IconMail } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Hub Case Study | Garrett Young",
  description: "How I connected five apps without mixing up who can see what: one sign-in, a clear line around what each app shares, and the tests behind it.",
};

// Every claim here comes from the Hub's data map and tests (eymerin/hub: docs/data-map.md, app/tests).
// Recheck them there before changing a number or moving something out of "not done yet".

const FACTS = [
  { value: "1", label: "sign-in for five apps" },
  { value: "53", label: "tests run against a copy of the database" },
  { value: "3", label: "checks on every push: tests, packages, leaked keys" },
];

const SHARED = [
  { app: "Brobot", sends: "Workouts done or skipped and a reason category, reminders, goals, and mood and energy as numbers", keeps: "Every chat message. Chats go to its AI provider, never to the Hub" },
  { app: "FreshPrep", sends: "Planned and eaten meals, calories and macros, prep days, expired food, goals", keeps: "Your full recipe collection and shopping list" },
  { app: "MakePerfect", sends: "Routines, finished sessions, ranks and milestones", keeps: "Practice notes" },
  { app: "Recipe Swipe", sends: "Only the recipes you choose to send to FreshPrep", keeps: "What you swipe on and save" },
];

const CODE = [
  { title: "You sign in to the Hub", body: "It gets a single-use code for each of the other apps and keeps them on the phone." },
  { title: "You open another app", body: "It asks the Hub for its code. Android confirms which app is asking, and the Hub checks that app’s signature." },
  { title: "The app trades its code in", body: "It gets a Hub sign-in of its own, limited to what that app sends. The code stops working, so a copied one is useless." },
];

const DECISIONS = [
  {
    tradeoff: "Convenience vs. another thing to steal",
    title: "Nobody types a password twice",
    body: "My first version made me sign in to each app, then press Sync. After a day on my own phone I didn’t want to use it. Passing the password around would have been the quick fix. Single-use codes took longer, but the other apps never need your password.",
  },
  {
    tradeoff: "One more key vs. a full sign-in on the home screen",
    title: "Widgets get their own small key",
    body: "A home screen widget only needs today. Its key can read one person’s day and nothing else, and it can be turned off without signing out.",
  },
  {
    tradeoff: "Slower to build vs. safe when I make a mistake",
    title: "The database decides who sees what",
    body: "Each row belongs to one person, and the database refuses everyone else. If a screen has a bug, it still can’t show you someone else’s weight.",
  },
  {
    tradeoff: "Privacy vs. being a nuisance",
    title: "The lock waits a minute",
    body: "You can lock the Hub with your fingerprint, face or PIN. It’s off at first, and it gives you a minute, because checking a recipe and coming back shouldn’t cost a fingerprint.",
  },
];

const FOUND = [
  {
    how: "Writing down where all the data goes",
    title: "An export that left out almost everything",
    body: "FreshPrep’s export saved an activity log, but no recipes, plan or meals. Now one file holds all of it. I saved a backup, erased the app, loaded the file, and everything came back.",
  },
  {
    how: "Waiting 62 seconds with a clock",
    title: "A lock that was late",
    body: "The Hub should have locked after a minute and didn’t. It was counting from a signal Android sent 3.5 seconds after I left. Now it counts from the moment you leave.",
  },
  {
    how: "Reading the list of permissions",
    title: "A recipe app asking for the microphone",
    body: "Recipe Swipe’s Android build asked to record audio and draw over other apps. It uses neither. Both are gone.",
  },
];

const OPEN = [
  "Each app’s sign-in now covers only what that app sends, and has its own off switch. An older sign-in keeps its wider access until that app next syncs.",
  "Deleting a whole Hub account is built and tested on a copy of the database. It isn’t switched on yet.",
  "The Android apps are signed with my own private key, but they aren’t in any store. I install them by hand.",
  "The lock hides the Hub. It doesn’t encrypt what’s on the phone.",
  "I’m the only user so far, so I have no results from other people to share.",
];

const label = "text-sm font-semibold tracking-[0.08em] uppercase mb-4 text-site-accent";
const heading = "font-display font-semibold text-3xl sm:text-4xl tracking-tight leading-tight text-site-ink";
const wrap = "max-w-6xl mx-auto px-6 sm:px-8 py-16 sm:py-24";

export default function HubCaseStudy() {
  return (
    <div data-theme="hb" className="theme-hb">
      <section data-deep-hero className="bg-site-deep text-site-ondeep">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-8 pb-16 sm:pb-20">
          <Link href="/work/hub" className="inline-flex items-center gap-2 text-sm text-site-deepsub hover:text-site-ondeep transition-colors mb-10">
            <IconArrowLeft size={16} /> Hub at a glance
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <AppMark slug="hub" size={56} />
            <p className="text-[13px] uppercase tracking-[0.16em] text-site-deepsub">Hub case study</p>
          </div>
          <h1 className="font-display font-bold text-4xl sm:text-6xl leading-[1.06] tracking-[-0.03em] max-w-[860px]">
            Five apps share one day. <span className="text-site-deepaccent">Your chats stay out of it.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl leading-relaxed text-site-deepsub max-w-[640px]">
            The Hub puts my workouts, meals, practice and weight on one screen. That makes it the most useful app I’ve built, and the one with the most to lose.
          </p>
          <dl className="mt-10 grid sm:grid-cols-3 gap-6 py-6 border-y border-site-deepline max-w-[820px]">
            {FACTS.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end gap-2">
                <dt className="text-[15px] leading-snug">{f.label}</dt>
                <dd className="font-display font-bold text-4xl leading-none text-site-deepaccent">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`${wrap} grid md:grid-cols-2 gap-10 md:gap-16`}>
        <Reveal>
          <p className={label}>The problem</p>
          <h2 className={`${heading} mb-5`}>Connecting apps makes each one riskier.</h2>
          <p className="text-lg leading-relaxed text-site-secondary">
            A list of meals says little on its own. Add weight, mood and missed workouts and it describes a person. Each app I connect makes the Hub more useful and a leak more serious.
          </p>
        </Reveal>
        <Reveal delay={120} className="rounded-[20px] bg-site-tint p-8 sm:p-10 flex flex-col justify-center">
          <p className={label}>The rule</p>
          <p className="font-display font-semibold text-2xl sm:text-3xl leading-snug text-site-ink">Share what happened, not what was said.</p>
        </Reveal>
      </section>

      <section className="bg-site-raised border-y border-site-border">
        <div className={wrap}>
          <Reveal>
            <p className={label}>What crosses over</p>
            <h2 className={`${heading} mb-4`}>A short list for each app.</h2>
            <p className="text-lg leading-relaxed text-site-secondary max-w-[640px] mb-10">The Hub only accepts events on a fixed list. Anything else is turned away at the door.</p>
          </Reveal>
          <ul className="grid gap-4">
            {SHARED.map((s) => (
              <Reveal as="li" key={s.app} className="rounded-[20px] bg-site-surface border border-site-border p-6 sm:p-7 grid md:grid-cols-[160px_1fr_1fr] gap-4 md:gap-8">
                <h3 className="font-display font-semibold text-xl text-site-ink">{s.app}</h3>
                <div>
                  <p className="text-sm font-semibold text-site-accent mb-1">Goes to the Hub</p>
                  <p className="text-base leading-relaxed text-site-secondary">{s.sends}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-site-ink mb-1">Never goes to the Hub</p>
                  <p className="text-base leading-relaxed text-site-secondary">{s.keeps}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className={wrap}>
        <Reveal>
          <p className={label}>Signing in once</p>
          <h2 className={`${heading} mb-12`}>How an app proves who it is.</h2>
        </Reveal>
        <ol className="grid md:grid-cols-3 gap-10 md:gap-8">
          {CODE.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100} className="flex gap-4">
              <span className="w-9 h-9 shrink-0 rounded-full bg-site-tint text-site-tintink text-[19px] font-display font-bold flex items-center justify-center">{i + 1}</span>
              <div>
                <h3 className="font-display font-semibold text-xl text-site-ink mb-2">{s.title}</h3>
                <p className="text-base leading-relaxed text-site-secondary">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="bg-site-raised border-y border-site-border">
        <div className={wrap}>
          <Reveal>
            <p className={label}>Key decisions</p>
            <h2 className={`${heading} mb-12`}>What I chose, and what it cost.</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6">
            {DECISIONS.map((d) => (
              <Reveal key={d.title} className="rounded-[20px] bg-site-surface border border-site-border p-7 flex flex-col gap-4">
                <p className="self-start text-[13px] font-medium px-3 py-1 rounded-full bg-site-tint text-site-tintink">{d.tradeoff}</p>
                <h3 className="font-display font-semibold text-xl leading-snug text-site-ink">{d.title}</h3>
                <p className="text-base leading-relaxed text-site-secondary">{d.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={wrap}>
        <Reveal>
          <p className={label}>What I got wrong</p>
          <h2 className={`${heading} mb-12`}>Three problems I found by checking.</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-10">
          {FOUND.map((f, i) => (
            <Reveal key={f.title} delay={i * 100} className="pt-6 border-t-2 border-site-accent">
              <h3 className="font-display font-semibold text-[22px] leading-snug text-site-ink mb-3">{f.title}</h3>
              <p className="text-base leading-relaxed text-site-secondary mb-4">{f.body}</p>
              <p className="text-[15px] leading-snug text-site-ink"><span className="font-semibold">Found by: </span>{f.how.charAt(0).toLowerCase() + f.how.slice(1)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 sm:px-8 pb-20 sm:pb-24">
        <Reveal className="rounded-[24px] border border-site-border bg-site-surface p-8 sm:p-12 grid md:grid-cols-[1fr_1.4fr] gap-10">
          <div>
            <p className={label}>Not done yet</p>
            <h2 className="font-display font-semibold text-3xl tracking-tight leading-tight text-site-ink">What I’d want fixed before anyone else uses it.</h2>
          </div>
          <ul className="flex flex-col gap-4 list-disc pl-5 marker:text-site-accent">
            {OPEN.map((o) => <li key={o} className="text-base leading-relaxed text-site-lead pl-1">{o}</li>)}
          </ul>
        </Reveal>
      </section>

      <section className="border-t border-site-border">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-14 flex flex-wrap items-center justify-between gap-8">
          <Link href="/work/hub" className="inline-flex items-center gap-2 font-semibold text-site-accent"><IconArrowLeft /> See the Hub’s screens</Link>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 px-6 py-[11px] rounded-md border border-site-strong text-site-ink text-[19px] font-medium hover:border-site-accent hover:text-site-accent transition-colors">
            <IconMail /> Talk to me about Hub
          </a>
        </div>
      </section>
    </div>
  );
}
