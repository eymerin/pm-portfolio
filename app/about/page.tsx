import Link from "next/link";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  path: "/about",
  title: "About",
  description: "Garrett Young went from support and operations to running a knowledge program, and builds products solo. Now seeking an Associate PM role.",
});

// Every fact here is also on the résumé (app/resume/page.tsx). Keep the two in step.

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-6 sm:px-8 py-14 sm:py-20">
      <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-site-ink leading-tight mb-8">I learned product from the support side.</h1>
      <div className="space-y-5 text-lg leading-relaxed text-site-secondary">
        <p>
          I&apos;ve worked in healthcare operations, sales, technical support and escalations. Working directly with users taught me where friction builds, where a workflow breaks down, and which requests point to a bigger problem.
        </p>
        <p>
          At JobNimbus, as an escalations specialist, I found in the ticket data that setting up integrations was a major source of trouble for customers. I wrote the business case, built a working prototype of an AI assistant to help with setup, and presented it to the VP and Director of Product.
        </p>
        <p>
          Today I&apos;m a Knowledge Program Analyst there. I own the knowledge base and the chatbot&apos;s deflection rate. I also built the AI workflow that checks facts, drafts articles and flags anything it can&apos;t confirm for a person to review.
        </p>
        <p>
          On my own time I design and build products. There are six on this site, and one of them, No Trouble, draws on having worked both ends of a support handoff.
        </p>
        <p>
          I&apos;m looking for an Associate Product Manager role, where finding the problem, scoping the fix and seeing it through is the whole job.
        </p>
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/#work" className="px-6 py-3 rounded-md bg-site-action text-site-onaction text-[19px] font-bold hover:brightness-110 transition">See my work</Link>
        <Link href="/resume" className="px-6 py-[11px] rounded-md border border-site-strong text-site-ink text-[19px] font-medium hover:border-site-accent hover:text-site-accent transition-colors">Read my résumé</Link>
      </div>
    </div>
  );
}
