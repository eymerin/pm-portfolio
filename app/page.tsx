import Link from "next/link";
import { PROJECTS } from "@/lib/projects";
import { CONTACT } from "@/lib/contact";
import { pageMeta, ROLE_LINE } from "@/lib/site";
import AppMark from "@/components/ui/AppMark";
import DesktopShot from "@/components/ui/DesktopShot";
import PhoneShot from "@/components/ui/PhoneShot";
import Reveal from "@/components/ui/Reveal";
import { IconMail, IconLinkedIn } from "@/components/ui/Icons";

export const metadata = pageMeta({
  path: "/",
  title: `Garrett Young | ${ROLE_LINE}`,
  description: "Six working products Garrett Young built solo, one live to try, with case studies on the decisions behind them.",
});

// Highest-leverage proof points, drawn from the current résumé (see app/resume/page.tsx).
const TRACK = [
  { value: "~5x", label: "Faster knowledge base updates from my AI workflow", href: "/resume#knowledge-program-analyst" },
  { value: "+10%", label: "Chatbot deflection, a KPI I own", href: "/resume#knowledge-program-analyst" },
  { value: String(PROJECTS.length), label: `Working products built solo, ${PROJECTS.filter((p) => p.live).length} live to try`, href: "#work" },
  { value: "System-wide", label: "Records policy adopted at U of U Health", href: "/resume#health-information-specialist" },
];

const NUMERALS = ["i.", "ii.", "iii.", "iv.", "v.", "vi."];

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
  return (
    <>
      {/* ── HERO (drenched: the "30" of 60-30-10) ── */}
      <section data-deep-hero className="bg-site-deep text-site-ondeep">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-16 pb-20 sm:pt-20 sm:pb-24">
          <p className="text-[13px] uppercase tracking-[0.16em] text-site-deepsub mb-5">● {ROLE_LINE}</p>
          <h1 className="font-display font-bold text-[42px] sm:text-6xl lg:text-[68px] leading-[1.04] tracking-[-0.035em] max-w-[880px]">
            I turn user problems into <span className="text-site-deepaccent">shipped products.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl leading-relaxed text-site-ondeep max-w-[600px]">
            Support and ops taught me where users get stuck. Now I find the gap, scope the fix, and build it.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="#work" className="px-6 py-3 rounded-md bg-site-deepbtn text-site-ondeepbtn text-[19px] font-bold hover:brightness-110 transition">
              See my work
            </Link>
            <Link href="#contact" className="px-6 py-[11px] rounded-md border border-site-deepsub text-site-ondeep text-[19px] font-medium hover:bg-site-ondeep/10 transition-colors">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      {/* ── PROOF: big numbers (light) ── */}
      <section aria-label="Track record" className="border-b border-site-border">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-12 grid gap-x-6 gap-y-10 sm:gap-10 grid-cols-2 lg:grid-cols-4">
          {TRACK.map(({ value, label, href }, i) => (
            <Reveal key={label} delay={i * 80}>
              <Link href={href} className="group block">
                <span className="block font-display font-bold text-[clamp(1.25rem,6.5vw,2.25rem)] lg:text-[40px] leading-none tracking-[-0.03em] whitespace-nowrap text-site-accent mb-2">{value}</span>
                <span className="block text-[15px] leading-snug text-site-secondary underline decoration-site-strong underline-offset-4 group-hover:text-site-accent group-hover:decoration-site-accent transition-colors">{label}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── SELECTED WORK: numbered list (light) ── */}
      <section id="work" className="scroll-mt-20 max-w-6xl mx-auto px-6 sm:px-8 pt-16 sm:pt-20 pb-10">
        <Reveal>
          <h2 className="font-display font-bold text-3xl sm:text-[40px] tracking-[-0.03em] text-site-ink mb-6">Selected work</h2>
        </Reveal>
        <ol className="border-b border-site-border">
          {PROJECTS.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 80} className="border-t border-site-border">
              <Link href={`/work/${p.slug}`} className="group grid grid-cols-[24px_48px_minmax(0,1fr)] sm:grid-cols-[32px_56px_minmax(0,1fr)_auto] items-center gap-x-3 sm:gap-x-5 gap-y-5 py-8">
                <span className="font-display text-lg text-site-accent">{NUMERALS[i]}</span>
                <AppMark slug={p.slug} size={48} />
                <span>
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-site-ink group-hover:text-site-accent transition-colors font-display font-semibold text-2xl sm:text-[28px]">{p.name}</span>
                    <span className="text-[13px] px-3 py-1 rounded-full bg-site-tint text-site-tintink">{p.live ? "Live to try" : p.tags[p.tags.length - 1]}</span>
                  </span>
                  <span className="block mt-1.5 text-[15px] sm:text-base leading-snug text-site-secondary max-w-[520px]">{p.line}</span>
                </span>
                {/* Desktop apps get one large shot, cropped at the edge so it stays readable. */}
                <span className={`theme-${p.color} col-span-3 sm:col-span-1 flex h-[240px] sm:w-[320px] overflow-hidden rounded-2xl bg-site-tint pt-7 ${p.device === "desktop" ? "pl-7" : "justify-center gap-4 px-6"}`}>
                  {p.device === "desktop" ? (
                    <DesktopShot screen={p.screens[0]} sizes="480px" className="w-[480px] shrink-0 self-start" />
                  ) : (
                    p.screens.slice(0, 2).map((s) => <PhoneShot key={s.src} screen={s} sizes="130px" className="w-[130px] self-start" />)
                  )}
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>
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
            <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-site-action text-site-onaction text-[19px] font-bold hover:brightness-110 transition">
              <IconMail /> Email me
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-[11px] rounded-md border border-site-strong text-site-ink text-[19px] font-medium hover:border-site-accent hover:text-site-accent transition-colors">
              <IconLinkedIn /> LinkedIn
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
