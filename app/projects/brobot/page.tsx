import type { Metadata } from "next";
import Link from "next/link";
import AppMark from "@/components/ui/AppMark";
import PhoneShot from "@/components/ui/PhoneShot";
import Reveal from "@/components/ui/Reveal";
import type { Screen } from "@/lib/projects";
import { CONTACT } from "@/lib/contact";
import { IconArrowLeft, IconMail } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Brobot Case Study | Garrett Young",
  description: "How I built an AI workout buddy people can trust: the app shows what was really saved, whatever the chat says.",
};

// Every claim here comes from Brobot's repo (eymerin/brobot: README.md, src/lib/prompt.ts, reminders.ts,
// notifications.ts and cards/). Recheck them there before changing a number.

const FACTS = [
  { value: "10 min", label: "the shortest workout he’ll suggest" },
  { value: "14 days", label: "of check-ins set ahead, so they arrive with the app closed" },
  { value: "370", label: "fact cards that open when you finish something" },
];

const shot = (name: string, alt: string): Screen => ({ src: `/work/brobot-card-${name}.png`, alt });

const TRUTH = [
  { title: "When it worked", body: "The card shows the reminder as it was saved, with its days and time. One tap changes it.", screen: shot("saved", "Brobot says the reminder is set, and a card below reads Reminder saved: Water the plants, Monday and Thursday at 6:30 PM") },
  { title: "When it didn’t", body: "Brobot still says “Done.” The card says nothing was saved and links to where you can set it yourself.", screen: shot("failed", "Brobot says Done, but the card below reads Nothing was saved, with a link to open Reminders") },
];

const STEPS = [
  { title: "Brobot asks for the change", body: "Along with his message, he sends the app the exact name, days and time." },
  { title: "The app makes it", body: "It checks the days and times, saves what’s valid, and keeps a note of what happened." },
  { title: "The app looks for a mismatch", body: "If he says it’s set but sent nothing to save, the app asks him once more. If that fails too, the card tells you." },
];

const REWARD = [
  { title: "Before the workout", body: "You get half a fact, tied to the one thing that’s due.", screen: shot("sealed", "A locked fact card: This animal's heart stops all winter. Then spring hits. Finish Push day to unlock it.") },
  { title: "After it", body: "Finishing opens the card and keeps it in your collection.", screen: shot("open", "The same card opened after the workout: The Ultimate Rest Day, about wood frogs that freeze all winter, with its source") },
];

const DECISIONS = [
  {
    tradeoff: "Consistency vs. flexibility",
    title: "He stops at ten minutes, you don’t have to",
    body: "Brobot talks you down from 30 minutes to 10 and no lower. If you tell him five is all you’ve got, he says yes right away, and the day counts.",
  },
  {
    tradeoff: "Reward vs. nagging",
    title: "One card per task, however many nudges",
    body: "A new fact in every nudge would reward ignoring him. Each reminder about the same workout shows the same card, and acting sooner improves the odds of a rare one.",
  },
  {
    tradeoff: "Motivation vs. fairness",
    title: "A bad week still has a chance",
    body: "The rarest cards come up 9% of the time for someone on a roll and 3% for someone who isn’t. It’s never zero, because that’s the person who needs a reason to come back.",
  },
  {
    tradeoff: "A faster start vs. no surprises",
    title: "He tells you what he shares first",
    body: "Claude, an AI made by Anthropic, writes his replies, so your chats go there. That includes anything you say about your health, and a guess at your mood. Nothing is sent until you’ve seen that notice.",
  },
];

const FOUND = [
  {
    title: "Every message failed",
    body: "Setting reminders in chat made his reply format too complex for Claude, which refused it. My own tests hadn’t caught it. I cut the format down and checked the new one against the real service.",
  },
  {
    title: "Done had no way back",
    body: "One wrong tap logged a workout, moved the streak and told my other apps. Now you can undo it, and Brobot waits up to a minute before passing it on.",
  },
  {
    title: "Nudges could be an hour late",
    body: "Newer Android phones can hold notifications back unless you allow exact timing. An accountability buddy who shows up late isn’t one. Settings now says so and opens the right switch.",
  },
];

const OPEN = [
  "I’m the main user, so I can’t say yet whether the cards change what people do.",
  "His newest personality changes pass my tests, but they haven’t had real conversations yet.",
  "The check for false claims covers reminders. Other promises he makes in chat aren’t checked the same way.",
  "He needs the internet to talk. Reminders still arrive offline, but he can’t answer.",
];

const label = "text-sm font-semibold tracking-[0.08em] uppercase mb-4 text-site-accent";
const heading = "font-display font-semibold text-3xl sm:text-4xl tracking-tight leading-tight text-site-ink";
const wrap = "max-w-6xl mx-auto px-6 sm:px-8 py-16 sm:py-24";

function Pair({ items }: { items: typeof TRUTH }) {
  return (
    <div className="grid sm:grid-cols-2 gap-12 sm:gap-8 max-w-[760px]">
      {items.map((t, i) => (
        <Reveal key={t.title} delay={i * 100}>
          <PhoneShot screen={t.screen} sizes="300px" className="max-w-[300px] mb-6" />
          <h3 className="font-display font-semibold text-xl text-site-ink mb-2">{t.title}</h3>
          <p className="text-base leading-relaxed text-site-secondary max-w-[320px]">{t.body}</p>
        </Reveal>
      ))}
    </div>
  );
}

export default function BrobotCaseStudy() {
  return (
    <div data-theme="bb" className="theme-bb">
      <section data-deep-hero className="bg-site-deep text-site-ondeep">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-8 pb-16 sm:pb-20">
          <Link href="/work/brobot" className="inline-flex items-center gap-2 text-sm text-site-deepsub hover:text-site-ondeep transition-colors mb-10">
            <IconArrowLeft size={16} /> Brobot at a glance
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <AppMark slug="brobot" size={56} />
            <p className="text-[13px] uppercase tracking-[0.16em] text-site-deepsub">Brobot case study</p>
          </div>
          <h1 className="font-display font-bold text-4xl sm:text-6xl leading-[1.06] tracking-[-0.03em] max-w-[860px]">
            He said the reminder was set. <span className="inline-block text-site-deepaccent">It wasn’t.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl leading-relaxed text-site-deepsub max-w-[640px]">
            Brobot is a workout buddy who texts you, and an AI writes what he says. I asked him for a reminder on my own phone. He cheerfully confirmed it and saved nothing.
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
          <h2 className={`${heading} mb-5`}>A friendly voice is easy to believe.</h2>
          <p className="text-lg leading-relaxed text-site-secondary">
            Brobot is built to sound like a friend. That makes his mistakes worse. If a settings screen fails, you see an error. When he failed, I got a thumbs up, and I’d have found out when the reminder never came.
          </p>
        </Reveal>
        <Reveal delay={120} className="rounded-[20px] bg-site-tint p-8 sm:p-10 flex flex-col justify-center">
          <p className={label}>The rule</p>
          <p className="font-display font-semibold text-2xl sm:text-3xl leading-snug text-site-ink">Brobot does the talking. The app says what happened.</p>
        </Reveal>
      </section>

      <section className="bg-site-raised border-y border-site-border">
        <div className={wrap}>
          <Reveal>
            <p className={label}>The fix</p>
            <h2 className={`${heading} mb-4`}>A card he can’t write.</h2>
            <p className="text-lg leading-relaxed text-site-secondary max-w-[640px] mb-12">After he changes a reminder, the app adds its own card under his message. These are real screens with a made-up chat.</p>
          </Reveal>
          <Pair items={TRUTH} />
        </div>
      </section>

      <section className={wrap}>
        <Reveal>
          <p className={label}>How it works</p>
          <h2 className={`${heading} mb-12`}>Check the action, not the words.</h2>
        </Reveal>
        <ol className="grid md:grid-cols-3 gap-10 md:gap-8">
          {STEPS.map((s, i) => (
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
            <p className={label}>A reason to open it</p>
            <h2 className={`${heading} mb-4`}>Leave them wondering.</h2>
            <p className="text-lg leading-relaxed text-site-secondary max-w-[640px] mb-12">
              Reminders are easy to swipe away, so some of them now start a strange fact and stop halfway. AI wrote the cards ahead of time and each one names its source, so opening one costs nothing and works offline.
            </p>
          </Reveal>
          <Pair items={REWARD} />
        </div>
      </section>

      <section className={wrap}>
        <Reveal>
          <p className={label}>Key decisions</p>
          <h2 className={`${heading} mb-12`}>What I chose, and why.</h2>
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
      </section>

      <section className="bg-site-raised border-y border-site-border">
        <div className={wrap}>
          <Reveal>
            <p className={label}>What else I got wrong</p>
            <h2 className={`${heading} mb-12`}>Three more things I had to fix.</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-10">
            {FOUND.map((f, i) => (
              <Reveal key={f.title} delay={i * 100} className="pt-6 border-t-2 border-site-accent">
                <h3 className="font-display font-semibold text-[22px] leading-snug text-site-ink mb-3">{f.title}</h3>
                <p className="text-base leading-relaxed text-site-secondary">{f.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
        <Reveal className="rounded-[24px] border border-site-border bg-site-surface p-8 sm:p-12 grid md:grid-cols-[1fr_1.4fr] gap-10">
          <div>
            <p className={label}>Not done yet</p>
            <h2 className="font-display font-semibold text-3xl tracking-tight leading-tight text-site-ink">What I still don’t know.</h2>
          </div>
          <ul className="flex flex-col gap-4 list-disc pl-5 marker:text-site-accent">
            {OPEN.map((o) => <li key={o} className="text-base leading-relaxed text-site-lead pl-1">{o}</li>)}
          </ul>
        </Reveal>
      </section>

      <section className="border-t border-site-border">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-14 flex flex-wrap items-center justify-between gap-8">
          <Link href="/work/brobot" className="inline-flex items-center gap-2 font-semibold text-site-accent"><IconArrowLeft /> See more of Brobot’s screens</Link>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 px-6 py-[11px] rounded-md border border-site-strong text-site-ink text-[19px] font-medium hover:border-site-accent hover:text-site-accent transition-colors">
            <IconMail /> Talk to me about Brobot
          </a>
        </div>
      </section>
    </div>
  );
}
