import Link from "next/link";
import AppMark from "@/components/ui/AppMark";
import { IconArrowRight, IconMail } from "@/components/ui/Icons";
import { CONTACT } from "@/lib/contact";
import { ALL_PROJECTS, type ProjectSlug } from "@/lib/projects";

/** How every project page and case study ends: the next project, and a way to talk about this one. */
export default function NextProject({ slug }: { slug: ProjectSlug }) {
  const idx = ALL_PROJECTS.findIndex((p) => p.slug === slug);
  const next = ALL_PROJECTS[(idx + 1) % ALL_PROJECTS.length];
  return (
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
          <IconMail /> Talk to me about {ALL_PROJECTS[idx].name}
        </a>
      </div>
    </section>
  );
}
