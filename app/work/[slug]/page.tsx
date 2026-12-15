import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "@/lib/projects";
import { CONTACT } from "@/lib/contact";
import AppMark from "@/components/ui/AppMark";
import PhoneShot from "@/components/ui/PhoneShot";
import PhoneCarousel from "@/components/work/PhoneCarousel";
import Reveal from "@/components/ui/Reveal";
import { IconArrowLeft, IconArrowRight, IconCheck, IconMail } from "@/components/ui/Icons";

const C = {
  fp: { text: "text-fp", bg: "bg-fp", tint: "bg-fp-tint", border: "border-fp" },
  mp: { text: "text-mp", bg: "bg-mp", tint: "bg-mp-tint", border: "border-mp" },
  bb: { text: "text-bb", bg: "bg-bb", tint: "bg-bb-tint", border: "border-bb" },
} as const;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return { title: `${p.name} | Garrett Young`, description: p.summary };
}

export default function ProjectSnapshot({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();
  const c = C[p.color];
  const idx = PROJECTS.findIndex((x) => x.slug === p.slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <>
      {/* ── HERO ── */}
      <section className={`${c.tint} border-b border-site-border`}>
        <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-8 pb-16 sm:pb-20">
          <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-site-secondary hover:text-site-accent transition-colors mb-10">
            <IconArrowLeft size={16} /> All work
          </Link>
          <div className="grid lg:grid-cols-[1fr_320px] gap-14 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <AppMark slug={p.slug} size={64} />
                <div>
                  <h1 className="font-display font-bold text-5xl sm:text-6xl tracking-[-0.025em] text-site-ink">{p.name}</h1>
                </div>
              </div>
              <p className={`font-display font-semibold text-2xl sm:text-[28px] leading-snug mb-4 ${c.text}`}>{p.tagline}</p>
              <p className="text-lg sm:text-xl leading-relaxed text-site-lead max-w-[620px] mb-8">{p.summary}</p>

              <dl className="grid sm:grid-cols-3 gap-5 py-6 border-y border-site-ink/10 mb-8 max-w-[720px]">
                {p.meta.map((m) => (
                  <div key={m.label}>
                    <dt className="text-xs font-semibold tracking-[0.08em] uppercase text-site-muted mb-1">{m.label}</dt>
                    <dd className="text-[15px] leading-snug text-site-ink">{m.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap items-center gap-3.5">
                {p.caseStudy ? (
                  <Link href={p.caseStudy} className="inline-flex items-center gap-2 px-6 py-[15px] rounded-full bg-site-action text-site-onaction font-semibold hover:brightness-110 transition">
                    Read the full case study <IconArrowRight />
                  </Link>
                ) : (
                  <span className="inline-flex items-center px-5 py-3 rounded-full border border-site-strong text-site-secondary text-[15px]">
                    Full case study coming soon
                  </span>
                )}
                <a href="#how-it-works" className="px-6 py-[15px] rounded-full border border-site-strong bg-site-surface text-site-ink font-medium hover:border-site-accent hover:text-site-accent transition-colors">
                  How it works
                </a>
              </div>
            </div>
            <PhoneCarousel screens={p.screens} labels={p.steps.map((s) => s.title)} dotClass={c.bg} />
          </div>
        </div>
      </section>

      {/* ── PROBLEM + INSIGHT ── */}
      <section className="max-w-6xl mx-auto px-6 sm:px-8 py-20 sm:py-24 grid md:grid-cols-2 gap-10 md:gap-16">
        <Reveal>
          <p className={`text-sm font-semibold tracking-[0.08em] uppercase mb-4 ${c.text}`}>The problem</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight leading-tight text-site-ink mb-5">{p.problem.headline}</h2>
          <p className="text-lg leading-relaxed text-site-secondary">{p.problem.body}</p>
        </Reveal>
        <Reveal delay={120} className={`rounded-[20px] ${c.tint} p-8 sm:p-10 flex flex-col justify-center`}>
          <p className={`text-sm font-semibold tracking-[0.08em] uppercase mb-4 ${c.text}`}>The insight</p>
          <blockquote className="font-display font-semibold text-2xl sm:text-3xl leading-snug text-site-ink">
            &ldquo;{p.insight}&rdquo;
          </blockquote>
        </Reveal>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="scroll-mt-20 bg-site-raised border-y border-site-border">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-20 sm:py-24">
          <Reveal>
            <p className={`text-sm font-semibold tracking-[0.08em] uppercase mb-4 ${c.text}`}>How it works</p>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight text-site-ink mb-14">Three steps, three screens.</h2>
          </Reveal>
          <ol className="grid md:grid-cols-3 gap-12 md:gap-8">
            {p.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 120} className="flex flex-col">
                <div className={`rounded-[20px] ${c.tint} pt-8 px-8 overflow-hidden mb-7 h-[340px]`}>
                  <PhoneShot screen={s.screen} sizes="240px" className="max-w-[230px] mx-auto transition-transform duration-500 hover:-translate-y-2" />
                </div>
                <div className="flex gap-4">
                  <span className={`w-9 h-9 shrink-0 rounded-full ${c.bg} text-white dark:text-site-bg font-display font-bold flex items-center justify-center`}>{i + 1}</span>
                  <div>
                    <h3 className="font-display font-semibold text-xl text-site-ink mb-2">{s.title}</h3>
                    <p className="text-base leading-relaxed text-site-secondary">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── DECISIONS ── */}
      <section className="max-w-6xl mx-auto px-6 sm:px-8 py-20 sm:py-24">
        <Reveal>
          <p className={`text-sm font-semibold tracking-[0.08em] uppercase mb-4 ${c.text}`}>Key decisions</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight text-site-ink mb-12">What I chose, and what I gave up.</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {p.decisions.map((d, i) => (
            <Reveal key={d.title} delay={i * 100} className="rounded-[20px] bg-site-surface border border-site-border p-7 flex flex-col gap-4">
              <span className={`self-start text-[13px] font-medium px-3 py-1 rounded-full ${c.tint} ${c.text}`}>{d.tradeoff}</span>
              <h3 className="font-display font-semibold text-xl leading-snug text-site-ink">{d.title}</h3>
              <p className="text-base leading-relaxed text-site-secondary">{d.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── WHERE IT STANDS ── */}
      <section className="max-w-6xl mx-auto px-6 sm:px-8 pb-20 sm:pb-24">
        <Reveal className="rounded-[24px] border border-site-border bg-site-surface p-8 sm:p-12 grid md:grid-cols-[1fr_1.2fr] gap-10 items-center">
          <div>
            <p className={`text-sm font-semibold tracking-[0.08em] uppercase mb-4 ${c.text}`}>Where it stands</p>
            <h2 className="font-display font-semibold text-3xl tracking-tight leading-tight text-site-ink mb-6">{p.status.headline}</h2>
            {p.caseStudy ? (
              <Link href={p.caseStudy} className={`inline-flex items-center gap-2 font-semibold ${c.text} group`}>
                Read the full case study <IconArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            ) : (
              <p className="text-site-secondary">The full write-up is on its way.</p>
            )}
          </div>
          <ul className="flex flex-col gap-4">
            {p.status.points.map((pt) => (
              <li key={pt} className="flex gap-3 text-base leading-relaxed text-site-lead">
                <span className={`mt-0.5 w-6 h-6 shrink-0 rounded-full ${c.tint} ${c.text} flex items-center justify-center`}>
                  <IconCheck size={14} />
                </span>
                {pt}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ── NEXT ── */}
      <section className="border-t border-site-border">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-14 flex flex-wrap items-center justify-between gap-8">
          <Link href={`/work/${next.slug}`} className="group flex items-center gap-4">
            <AppMark slug={next.slug} size={48} />
            <span>
              <span className="block text-sm text-site-muted">Next project</span>
              <span className="flex items-center gap-2 font-display font-semibold text-2xl text-site-ink group-hover:text-site-accent transition-colors">
                {next.name} <IconArrowRight className="transition-transform group-hover:translate-x-1" />
              </span>
            </span>
          </Link>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 px-6 py-[15px] rounded-full border border-site-strong text-site-ink font-medium hover:border-site-accent hover:text-site-accent transition-colors">
            <IconMail /> Talk to me about {p.name}
          </a>
        </div>
      </section>
    </>
  );
}
