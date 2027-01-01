import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "@/lib/projects";
import { CONTACT } from "@/lib/contact";
import AppMark from "@/components/ui/AppMark";
import PhoneShot from "@/components/ui/PhoneShot";
import DesktopShot from "@/components/ui/DesktopShot";
import PhoneCarousel from "@/components/work/PhoneCarousel";
import Reveal from "@/components/ui/Reveal";
import { IconArrowLeft, IconArrowRight, IconCheck, IconMail } from "@/components/ui/Icons";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: `${p.name} | Garrett Young`, description: p.summary };
}

export default async function ProjectSnapshot({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const idx = PROJECTS.findIndex((x) => x.slug === p.slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const desktop = p.device === "desktop";
  const caseStudy = p.caseStudy === "soon" ? null : p.caseStudy;

  return (
    <div data-theme={p.color} className={`theme-${p.color}`}>
      {/* ── HERO: same roles and classes as the Home hero ── */}
      <section data-deep-hero className="bg-site-deep text-site-ondeep">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-8 pb-16 sm:pb-20">
          <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-site-deepsub hover:text-site-ondeep transition-colors mb-10">
            <IconArrowLeft size={16} /> All work
          </Link>
          <div className={`grid grid-cols-[minmax(0,1fr)] ${desktop ? "lg:grid-cols-2" : "lg:grid-cols-[minmax(0,1fr)_320px]"} gap-14 items-center`}>
            <div>
              <div className="flex items-center gap-3 sm:gap-4 mb-6">
                <AppMark slug={p.slug} size={64} />
                <div>
                  <h1 className="font-display font-bold text-[clamp(2.25rem,11vw,3rem)] sm:text-6xl tracking-[-0.025em]">{p.name}</h1>
                </div>
              </div>
              <p className={`font-display font-semibold text-2xl sm:text-[28px] leading-snug mb-4 text-site-deepaccent`}>{p.tagline}</p>
              <p className="text-lg sm:text-xl leading-relaxed text-site-deepsub max-w-[620px] mb-8">{p.summary}</p>

              <dl className="grid sm:grid-cols-3 gap-5 py-6 border-y border-site-deepline mb-8 max-w-[720px]">
                {p.meta.map((m) => (
                  <div key={m.label}>
                    <dt className="text-xs font-semibold tracking-[0.08em] uppercase text-site-deepsub mb-1">{m.label}</dt>
                    <dd className="text-[15px] leading-snug">{m.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap items-center gap-3.5">
                {caseStudy && (
                  <Link href={caseStudy} className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-site-deepbtn text-site-ondeepbtn text-[19px] font-bold hover:brightness-110 transition">
                    Read the full case study <IconArrowRight />
                  </Link>
                )}
                {p.caseStudy === "soon" && (
                  <span className="text-[16px] italic text-site-deepsub">
                    Full case study coming soon
                  </span>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="px-6 py-[11px] rounded-md border border-site-deepsub text-site-ondeep text-[19px] font-medium hover:bg-site-ondeep/10 transition-colors">
                    Try it live
                  </a>
                )}
                <a href="#how-it-works" className="px-6 py-[11px] rounded-md border border-site-deepsub text-site-ondeep text-[19px] font-medium hover:bg-site-ondeep/10 transition-colors">
                  How it works
                </a>
              </div>
            </div>
            <div>
              <PhoneCarousel screens={p.screens} labels={p.screens.map((x) => p.steps.find((s) => s.screen === x)?.title ?? p.name)} dotClass="bg-site-ondeep" restClass="bg-site-deepline" device={p.device} />
              {p.screenNote && <p className="mt-3 text-center text-sm text-site-deepsub">{p.screenNote}</p>}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROBLEM + INSIGHT ── */}
      <section className="max-w-6xl mx-auto px-6 sm:px-8 py-20 sm:py-24 grid md:grid-cols-2 gap-10 md:gap-16">
        <Reveal>
          <p className={`text-sm font-semibold tracking-[0.08em] uppercase mb-4 text-site-accent`}>The problem</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight leading-tight text-site-ink mb-5">{p.problem.headline}</h2>
          <p className="text-lg leading-relaxed text-site-secondary">{p.problem.body}</p>
        </Reveal>
        <Reveal delay={120} className={`rounded-[20px] bg-site-tint p-8 sm:p-10 flex flex-col justify-center`}>
          <p className={`text-sm font-semibold tracking-[0.08em] uppercase mb-4 text-site-accent`}>The insight</p>
          <blockquote className="font-display font-semibold text-2xl sm:text-3xl leading-snug text-site-ink">
            &ldquo;{p.insight}&rdquo;
          </blockquote>
        </Reveal>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="scroll-mt-20 bg-site-raised border-y border-site-border">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-20 sm:py-24">
          <Reveal>
            <p className={`text-sm font-semibold tracking-[0.08em] uppercase mb-4 text-site-accent`}>How it works</p>
            <h2 className={`font-display font-semibold text-3xl sm:text-4xl tracking-tight text-site-ink ${p.screenNote ? "mb-4" : "mb-14"}`}>Three steps, three screens.</h2>
            {p.screenNote && <p className="text-base text-site-secondary mb-14">{p.screenNote}</p>}
          </Reveal>
          <ol className={desktop ? "grid gap-16" : "grid md:grid-cols-3 gap-12 md:gap-8"}>
            {p.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 120} className={desktop ? "grid grid-cols-[minmax(0,1fr)] md:grid-cols-[1.5fr_1fr] gap-7 md:gap-12 items-center" : "flex flex-col"}>
                {desktop ? (
                  <DesktopShot screen={s.screen} />
                ) : (
                  <div className={`rounded-[20px] bg-site-tint pt-8 px-8 overflow-hidden mb-7 h-[340px]`}>
                    <PhoneShot screen={s.screen} sizes="240px" className="max-w-[230px] mx-auto transition-transform duration-500 hover:-translate-y-2" />
                  </div>
                )}
                <div className="flex gap-4">
                  <span className={`w-9 h-9 shrink-0 rounded-full bg-site-action text-site-onaction text-[19px] font-display font-bold flex items-center justify-center`}>{i + 1}</span>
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
          <p className={`text-sm font-semibold tracking-[0.08em] uppercase mb-4 text-site-accent`}>Key decisions</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight text-site-ink mb-12">What I chose, and what I gave up.</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {p.decisions.map((d, i) => (
            <Reveal key={d.title} delay={i * 100} className="rounded-[20px] bg-site-surface border border-site-border p-7 flex flex-col gap-4">
              <span className={`self-start text-[13px] font-medium px-3 py-1 rounded-full bg-site-tint text-site-tintink`}>{d.tradeoff}</span>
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
            <p className={`text-sm font-semibold tracking-[0.08em] uppercase mb-4 text-site-accent`}>Where it stands</p>
            <h2 className="font-display font-semibold text-3xl tracking-tight leading-tight text-site-ink mb-6">{p.status.headline}</h2>
            {caseStudy && (
              <Link href={caseStudy} className={`inline-flex items-center gap-2 font-semibold text-site-accent group`}>
                Read the full case study <IconArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            )}
            {p.caseStudy === "soon" && <p className="text-site-secondary">The full write-up is on its way.</p>}
          </div>
          <ul className="flex flex-col gap-4">
            {p.status.points.map((pt) => (
              <li key={pt} className="flex gap-3 text-base leading-relaxed text-site-lead">
                <span className={`mt-0.5 w-6 h-6 shrink-0 rounded-full bg-site-tint text-site-tintink flex items-center justify-center`}>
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
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 px-6 py-[11px] rounded-md border border-site-strong text-site-ink text-[19px] font-medium hover:border-site-accent hover:text-site-accent transition-colors">
            <IconMail /> Talk to me about {p.name}
          </a>
        </div>
      </section>
    </div>
  );
}
