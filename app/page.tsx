import Link from "next/link";
import { PROJECTS } from "@/lib/projects";
import { CONTACT } from "@/lib/contact";
import ProjectCard from "@/components/home/ProjectCard";
import Portrait from "@/components/home/Portrait";
import Reveal from "@/components/ui/Reveal";
import { IconBuilding, IconGauge, IconLayers, IconMail, IconLinkedIn, IconSparkles } from "@/components/ui/Icons";

// Highest-leverage proof points, drawn from the current résumé (see app/resume/page.tsx).
const TRACK = [
  { icon: IconSparkles, title: "AI workflow in daily use", body: "Built the AI system JobNimbus uses every day to keep its help center accurate" },
  { icon: IconGauge, title: "Owns a KPI", body: "Responsible for the knowledge base and the AI chatbot's deflection rate" },
  { icon: IconLayers, title: "3 products shipped", body: "Researched, designed and built solo, two for Android" },
  { icon: IconBuilding, title: "Policy adopted system-wide", body: "Replaced U of U Health's 30-year records rule with 22, 15 or 7-year periods" },
];

const EMPLOYERS = ["JobNimbus", "EasyPost", "Verizon", "University of Utah Health"];

const BELIEFS = [
  {
    title: "Execution gaps, not inspiration gaps",
    body: "Users usually know what they want to do. The hard part is following through. The better question is where the workflow breaks.",
  },
  {
    title: "Objects with a lifecycle",
    body: "A prep batch, a support ticket, a reservation: things that get created, used up and resolved. That's where small UX decisions carry real weight.",
  },
  {
    title: "The seam between deciding and doing",
    body: "Planning tools and logging tools are everywhere. The interesting gap is the handoff between deciding and actually doing.",
  },
];

export default function Home() {
  const [featured, ...rest] = PROJECTS;

  return (
    <>
      {/* ── HERO ── */}
      <section className="max-w-6xl mx-auto px-6 sm:px-8 pt-12 pb-20 sm:pt-20 sm:pb-24 grid lg:grid-cols-[1fr_380px] gap-14 lg:gap-16 items-center">
        <div>
          <p className="inline-flex items-center gap-2.5 px-4 py-2 mb-7 rounded-full bg-site-tint text-site-tintink text-[15px] font-medium">
            <span className="w-2 h-2 rounded-full bg-site-accent animate-pulse-dot" aria-hidden="true" />
            Open to product manager roles
          </p>
          <h1 className="font-display font-bold text-[40px] leading-[1.1] sm:text-6xl lg:text-[64px] sm:leading-[1.06] tracking-[-0.025em] text-site-ink mb-6">
            Hi, I&apos;m Garrett. I turn user problems into shipped products.
          </h1>
          <p className="text-lg sm:text-xl leading-relaxed text-site-secondary max-w-[600px] mb-10">
            Years on the support and operations side of software taught me where users actually get stuck. Now I find
            those gaps, scope the fix, and build it.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link href="#work" className="px-7 py-4 rounded-full bg-site-action text-white font-semibold hover:brightness-110 transition">
              See my work
            </Link>
            <Link href="#contact" className="px-7 py-4 rounded-full border border-site-strong bg-site-surface text-site-ink font-medium hover:border-site-accent hover:text-site-accent transition-colors">
              Get in touch
            </Link>
          </div>
        </div>
        <Portrait />
      </section>

      {/* ── TRACK RECORD ── */}
      <section aria-label="Track record" className="bg-site-raised border-y border-site-border">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-10 pb-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRACK.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 80} className="flex gap-4">
              <span className="mt-1 w-10 h-10 shrink-0 rounded-xl bg-site-surface border border-site-border flex items-center justify-center text-site-accent">
                <Icon />
              </span>
              <div>
                <p className="font-display font-semibold text-xl leading-snug text-site-ink mb-1.5">{title}</p>
                <p className="text-[15px] leading-relaxed text-site-secondary">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="max-w-6xl mx-auto px-6 sm:px-8 pb-9 flex flex-wrap items-center gap-x-9 gap-y-3 font-display font-medium text-[17px] text-site-muted">
          <span className="font-sans text-[13px] tracking-[0.08em] uppercase">Worked at</span>
          {EMPLOYERS.map((e) => <span key={e}>{e}</span>)}
        </div>
      </section>

      {/* ── SELECTED WORK ── */}
      <section id="work" className="scroll-mt-20 max-w-6xl mx-auto px-6 sm:px-8 pt-24 sm:pt-28 pb-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <h2 className="font-display font-semibold text-4xl sm:text-[44px] tracking-tight text-site-ink">Selected work</h2>
          <p className="text-base leading-relaxed text-site-secondary max-w-[440px]">
            Start with a two-minute snapshot of each product. The full case study, with every decision and tradeoff, is one click further.
          </p>
        </Reveal>

        <Reveal className="mb-6">
          <ProjectCard project={featured} large />
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── HOW I THINK ── */}
      <section className="max-w-6xl mx-auto px-6 sm:px-8 py-24">
        <Reveal>
          <h2 className="font-display font-semibold text-4xl sm:text-[44px] tracking-tight text-site-ink mb-3">How I think about products</h2>
          <p className="text-[17px] leading-relaxed text-site-secondary max-w-[620px] mb-12">
            Patterns I&apos;ve seen in support escalations, product proposals, and the products I&apos;ve built.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-10">
          {BELIEFS.map((b, i) => (
            <Reveal key={b.title} delay={i * 100} className={`pt-6 border-t-2 ${i === 0 ? "border-site-accent" : "border-site-strong"}`}>
              <h3 className="font-display font-semibold text-[22px] leading-snug text-site-ink mb-3">{b.title}</h3>
              <p className="text-[17px] leading-relaxed text-site-secondary">{b.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="scroll-mt-20 border-t border-site-border">
        <Reveal className="max-w-6xl mx-auto px-6 sm:px-8 pt-24 pb-28 flex flex-wrap items-end justify-between gap-10">
          <div className="max-w-[640px]">
            <h2 className="font-display font-semibold text-5xl sm:text-[56px] leading-[1.05] tracking-[-0.025em] text-site-ink mb-5">
              Let&apos;s talk product.
            </h2>
            <p className="text-lg leading-relaxed text-site-secondary">
              If your team is working on adoption, execution or workflow friction, I&apos;d welcome the conversation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 px-6 py-[15px] rounded-full bg-site-action text-white font-semibold hover:brightness-110 transition">
              <IconMail /> Email me
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-[15px] rounded-full border border-site-strong text-site-ink font-medium hover:border-site-accent hover:text-site-accent transition-colors">
              <IconLinkedIn /> LinkedIn
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
