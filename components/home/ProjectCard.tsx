import Link from "next/link";
import type { Project } from "@/lib/projects";
import PhoneShot from "@/components/ui/PhoneShot";
import AppMark from "@/components/ui/AppMark";
import { IconArrowRight } from "@/components/ui/Icons";

const TINT = { fp: "bg-fp-tint", mp: "bg-mp-tint", bb: "bg-bb-tint", ub: "bg-site-tint", hb: "bg-hb-tint", nt: "bg-nt-tint" } as const;
const TEXT = { fp: "text-fp", mp: "text-mp", bb: "text-bb", ub: "text-site-accent", hb: "text-hb", nt: "text-nt" } as const;

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 text-[13px] text-site-secondary" aria-label="Tags">
      {tags.map((t) => (
        <li key={t} className="px-3 py-1 rounded-full border border-site-strong/70">{t}</li>
      ))}
    </ul>
  );
}

/** Two overlapping phones that rise slightly when the card is hovered. */
function Phones({ project, large }: { project: Project; large?: boolean }) {
  const [a, b] = project.screens;
  return (
    <div className={`relative overflow-hidden ${TINT[project.color]} ${large ? "min-h-[340px] h-full" : "aspect-[16/10]"}`}>
      <div className={`absolute left-1/2 ${large ? "top-10 w-[46%] max-w-[230px]" : "top-8 w-[40%] max-w-[190px]"} -translate-x-[88%] rotate-[-4deg] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-[-6deg]`}>
        <PhoneShot screen={b} sizes="(min-width: 1024px) 230px, 40vw" />
      </div>
      <div className={`absolute left-1/2 ${large ? "top-16 w-[46%] max-w-[230px]" : "top-12 w-[40%] max-w-[190px]"} -translate-x-[8%] rotate-[3deg] transition-transform duration-500 ease-out group-hover:-translate-y-4 group-hover:rotate-[5deg]`}>
        <PhoneShot screen={a} sizes="(min-width: 1024px) 230px, 40vw" />
      </div>
    </div>
  );
}

export default function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  const cta = (
    <span className={`mt-auto inline-flex items-center gap-2 font-semibold text-[15px] ${TEXT[project.color]}`}>
      Take a quick look
      <IconArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
    </span>
  );

  const shell =
    "group block h-full rounded-[20px] overflow-hidden bg-site-surface border border-site-border transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(20,25,35,0.25)] hover:border-site-strong";

  if (large) {
    return (
      <Link href={`/work/${project.slug}`} className={`${shell} grid md:grid-cols-2`}>
        <div className="p-8 sm:p-12 flex flex-col gap-5 order-2 md:order-1">
          <div className="flex flex-col items-start sm:flex-row sm:items-center gap-4">
            <AppMark slug={project.slug} size={52} />
            <Tags tags={project.tags} />
          </div>
          <h3 className="font-display font-semibold text-4xl sm:text-[40px] tracking-tight text-site-ink">{project.name}</h3>
          <p className="text-lg leading-relaxed text-site-lead">{project.summary}</p>
          <p className="pt-5 border-t border-site-border text-base leading-relaxed text-site-secondary">
            <span className="font-semibold text-site-ink">Key insight: </span>
            {project.insight}
          </p>
          {cta}
        </div>
        <div className="order-1 md:order-2">
          <Phones project={project} large />
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/work/${project.slug}`} className={`${shell} flex flex-col`}>
      <Phones project={project} />
      <div className="p-7 sm:p-9 flex flex-col gap-4 flex-1">
        <div className="flex items-center gap-3">
          <AppMark slug={project.slug} size={40} />
          <h3 className="font-display font-semibold text-[28px] tracking-tight text-site-ink">{project.name}</h3>
        </div>
        <Tags tags={project.tags} />
        <p className="text-[17px] leading-relaxed text-site-lead">{project.summary}</p>
        {cta}
      </div>
    </Link>
  );
}
