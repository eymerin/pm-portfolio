import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Projects — Garrett Young" };

export default function Projects() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 sm:py-20">
      <p className="text-xs text-site-emerald font-semibold uppercase tracking-widest mb-6">Portfolio</p>
      <h1 className="text-3xl sm:text-4xl font-bold text-site-ink leading-tight mb-4">Projects</h1>
      <p className="text-site-secondary text-base mb-10 sm:mb-14 max-w-xl leading-relaxed">
        I build products to explore real user problems, sharpen product judgment, and keep improving how I think. Each project explores a different product challenge: consumer retention, behavior systems, B2B operations, and privacy.
      </p>

      <div className="space-y-4">
        <Link href="/projects/freshprep" className="group block">
          <div className="bg-site-surface rounded-2xl p-8 border border-site-border/25 hover:border-site-accent/50 transition-all duration-300">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div className="flex-1 min-w-60">
                <h2 className="text-xl font-bold text-site-ink mb-2">FreshPrep</h2>
                <p className="text-sm text-site-secondary leading-relaxed max-w-md mb-3">
                  A meal prep system built for the part most tools ignore: the week after cooking.
                </p>
                <p className="text-xs text-site-muted max-w-md">
                  <span className="text-site-emerald font-semibold">PM Signal:</span> Lifecycle design, recurring retention, workflow simplification.
                </p>
              </div>
              <span className="text-sm text-site-muted group-hover:text-site-emerald transition-colors font-medium self-center shrink-0">
                View case study
              </span>
            </div>
          </div>
        </Link>

        <Link href="/projects/skilltrainer" className="group block">
          <div className="bg-site-surface rounded-2xl p-8 border border-site-border/25 hover:border-indigo-500/40 transition-all duration-300">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div className="flex-1 min-w-60">
                <h2 className="text-xl font-bold text-site-ink mb-2">MakePerfect</h2>
                <p className="text-sm text-site-secondary leading-relaxed max-w-md mb-3">
                  A structured practice system for people who already show up but still are not improving.
                </p>
                <p className="text-xs text-site-muted max-w-md">
                  <span className="text-site-emerald font-semibold">PM Signal:</span> Activation design, motivation systems, product loops.
                </p>
              </div>
              <span className="text-sm text-site-muted group-hover:text-indigo-400 transition-colors font-medium self-center shrink-0">
                View case study
              </span>
            </div>
          </div>
        </Link>

        <Link href="/projects/brobot" className="group block">
          <div className="bg-site-surface rounded-2xl p-8 border border-site-border/25 hover:border-site-accent/50 transition-all duration-300">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div className="flex-1 min-w-60">
                <h2 className="text-xl font-bold text-site-ink mb-2">Brobot</h2>
                <p className="text-sm text-site-secondary leading-relaxed max-w-md mb-3">
                  A workout buddy who&apos;s always happy to help, believes in your best, and bargains hard to get you there.
                </p>
                <p className="text-xs text-site-muted max-w-md">
                  <span className="text-site-emerald font-semibold">PM Signal:</span> Retention, motivation design, AI product judgment.
                </p>
              </div>
              <span className="text-sm text-site-muted group-hover:text-site-emerald transition-colors font-medium self-center shrink-0">
                View case study
              </span>
            </div>
          </div>
        </Link>

        <Link href="/projects/hub" className="group block">
          <div className="bg-site-surface rounded-2xl p-8 border border-site-border/25 hover:border-site-accent/50 transition-all duration-300">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div className="flex-1 min-w-60">
                <h2 className="text-xl font-bold text-site-ink mb-2">Hub</h2>
                <p className="text-sm text-site-secondary leading-relaxed max-w-md mb-3">
                  Your whole day from four other apps in one list, with the next thing on top and the right app a tap away.
                </p>
                <p className="text-xs text-site-muted max-w-md">
                  <span className="text-site-emerald font-semibold">PM Signal:</span> Integrations, ecosystem strategy, privacy trade-offs.
                </p>
              </div>
              <span className="text-sm text-site-muted group-hover:text-site-emerald transition-colors font-medium self-center shrink-0">
                View case study
              </span>
            </div>
          </div>
        </Link>

        <Link href="/projects/no-trouble" className="group block">
          <div className="bg-site-surface rounded-2xl p-8 border border-site-border/25 hover:border-site-accent/50 transition-all duration-300">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div className="flex-1 min-w-60">
                <h2 className="text-xl font-bold text-site-ink mb-2">No Trouble</h2>
                <p className="text-sm text-site-secondary leading-relaxed max-w-md mb-3">
                  Guided troubleshooting that gives support agents the next question to ask, and engineering a complete report.
                </p>
                <p className="text-xs text-site-muted max-w-md">
                  <span className="text-site-emerald font-semibold">PM Signal:</span> Workflow design, support operations, privacy.
                </p>
              </div>
              <span className="text-sm text-site-muted group-hover:text-site-emerald transition-colors font-medium self-center shrink-0">
                View case study
              </span>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
