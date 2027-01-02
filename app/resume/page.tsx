import { CONTACT } from "@/lib/contact";
import { pageMeta } from "@/lib/site";
import { IconFile, IconLinkedIn, IconMail } from "@/components/ui/Icons";

export const metadata = pageMeta({
  path: "/resume",
  title: "Résumé",
  description: "Résumé of Garrett Young, product-focused technical professional seeking an Associate Product Manager role.",
});

/** id: what the Home numbers link to. */
type Role = { id?: string; title: string; dates: string; bullets: string[] };
type Job = { company: string; location: string; roles: Role[] };

// Source: "Garrett Young - Resume Draft" Claude Doc (rev 36). Keep the two in sync.
const EXPERIENCE: Job[] = [
  {
    company: "JobNimbus",
    location: "Lehi, UT",
    roles: [
      {
        id: "knowledge-program-analyst",
        title: "Knowledge Program Analyst",
        dates: "Aug 2026 – Present",
        bullets: [
          "Designed and built an AI-assisted documentation workflow that sped up knowledge base updates nearly 5x: fact-checks update requests against internal sources, verifies new features in the live app with browser automation, produces annotated screenshots and full article drafts, and flags anything it cannot confirm for human review.",
          "Defined use cases and acceptance criteria for the Zoom chat and phone virtual agent that answers customer questions from the knowledge base, and worked with Zoom to define a retrieval-optimized article structure, now built into the AI drafting workflow.",
          "Contribute to interview design and analysis for an ongoing account hierarchy discovery project alongside a senior product designer, and present research findings to the VP of Product.",
          "Own the external knowledge base and AI chatbot deflection rate, raising deflection 10% to date by analyzing chats that did not deflect alongside retrieval data to separate content gaps from retrieval faults, so fixes target the right layer.",
          "Partner with product and marketing managers in launch planning so new features are documented before go-to-market.",
        ],
      },
      {
        title: "Escalations Specialist (Product-Focused)",
        dates: "May 2025 – Aug 2026",
        bullets: [
          "Identified integration setup complexity as a major source of customer friction from ticket data; built the business case and a working prototype for an AI-powered Integration Assistant and presented it to the VP and Director of Product.",
          "Spotted a pattern across three unrelated enterprise issues and worked with an engineer to resolve the underlying architectural issue, improving reliability and enabling higher transaction volume through a strategic integration.",
          "Built AI support automations (Claude API, MCP) that sped up root-cause analysis; contributed to backlog refinement and sprint planning.",
        ],
      },
      { title: "Technical Support Specialist", dates: "Feb 2025 – May 2025", bullets: [] },
    ],
  },
  {
    company: "EasyPost",
    location: "Lehi, UT",
    roles: [
      {
        title: "Technical Support Engineer",
        dates: "July 2024 – Jan 2025",
        bullets: [
          "Partnered with a Senior Implementation Engineer to deploy a production shipping environment for a commercial airline, gathering requirements from warehouse leadership and IT and aligning on costs and timelines; supported API and database integrations using SQL.",
        ],
      },
    ],
  },
  {
    company: "Verizon Wireless",
    location: "Riverton, UT",
    roles: [
      {
        title: "Sales Specialist",
        dates: "Sept 2022 – July 2024",
        bullets: ["Guided customers through device selection and technical troubleshooting; exceeded annual sales goals by 25%+."],
      },
    ],
  },
  {
    company: "University of Utah Health",
    location: "Salt Lake City, UT",
    roles: [
      {
        id: "health-information-specialist",
        title: "Health Information Specialist",
        dates: "Mar 2014 – June 2020",
        bullets: [
          "Led evaluation and implementation of a cloud-based warehouse management system for archived medical records, defining requirements with the vendor, then trained staff to re-inventory about 50,000 record boxes, improving data accuracy and reducing software costs.",
          "Researched state and federal retention requirements and recommended replacing a 30-year standard with record-specific periods of 22, 15, or 7 years; adopted system-wide, enabling compliant disposal of thousands of boxes and lower storage costs.",
        ],
      },
    ],
  },
];

const AWARDS = [
  "AI Builder Day, Utah AI Hackathon (Aug 2026): won a cash bounty on a three-person team building a DME ordering system for BetterRX, shaping clinical workflow and product decisions with a healthcare operations background.",
];

const SKILLS = [
  {
    group: "Product and analysis",
    items: ["Product Discovery", "User Research", "Product Requirements", "User Stories", "Acceptance Criteria", "Backlog Management", "Agile / Scrum", "Stakeholder Management", "Go-to-Market Support", "KPI Ownership"],
  },
  {
    group: "AI, technical, healthcare",
    items: ["Claude API", "Prompt Engineering", "Playwright", "MCP", "APIs", "SQL", "Python", "JavaScript", "Epic", "HIPAA"],
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <h2 className="text-sm font-semibold tracking-[0.08em] uppercase text-site-accent mb-6">{children}</h2>;
}

export default function Resume() {
  return (
    <div className="max-w-3xl mx-auto px-6 sm:px-8 py-14 sm:py-20">
      {/* ── HEADER ── */}
      <header className="mb-12">
        <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-site-ink mb-2">Garrett Young</h1>
        <p className="text-lg text-site-secondary mb-1">Product-Focused Technical Professional</p>
        <p className="text-[15px] text-site-muted mb-8">South Jordan, UT · Seeking an Associate Product Manager role</p>
        <div className="flex flex-wrap gap-3">
          <a href="/Garrett_Young_Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-site-action text-site-onaction text-[19px] font-bold hover:brightness-110 transition">
            <IconFile /> PDF résumé
          </a>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 px-5 py-[11px] rounded-md border border-site-strong text-site-ink text-[19px] font-medium hover:border-site-accent hover:text-site-accent transition-colors">
            <IconMail /> Email
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-[11px] rounded-md border border-site-strong text-site-ink text-[19px] font-medium hover:border-site-accent hover:text-site-accent transition-colors">
            <IconLinkedIn /> LinkedIn
          </a>
        </div>
      </header>

      {/* ── SUMMARY ── */}
      <section className="mb-14 pt-10 border-t border-site-border">
        <SectionLabel>Summary</SectionLabel>
        <p className="text-lg leading-relaxed text-site-lead">
          Knowledge Program Analyst at a B2B SaaS CRM company who builds AI systems that keep customer-facing documentation
          accurate as the product changes, and owns the knowledge base and AI chatbot deflection rate as core KPIs.
          Background in healthcare operations, software implementation, and full-stack development. Seeking an Associate
          Product Manager role.
        </p>
      </section>

      {/* ── EXPERIENCE ── */}
      <section className="mb-14 pt-10 border-t border-site-border">
        <SectionLabel>Experience</SectionLabel>
        <div className="flex flex-col gap-12">
          {EXPERIENCE.map((job) => (
            <article key={job.company}>
              <h3 className="font-display font-semibold text-2xl text-site-ink">
                {job.company} <span className="font-sans font-normal text-base text-site-muted">· {job.location}</span>
              </h3>
              <div className="mt-4 flex flex-col gap-6 border-l-2 border-site-border pl-5">
                {job.roles.map((role) => (
                  <div key={role.title} id={role.id} className="scroll-mt-24">
                    <p className="font-semibold text-site-ink">
                      {role.title} <span className="font-normal text-sm text-site-muted">· {role.dates}</span>
                    </p>
                    {role.bullets.length > 0 && (
                      <ul className="mt-3 flex flex-col gap-2.5">
                        {role.bullets.map((b) => (
                          <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-site-secondary">
                            <span className="w-1.5 h-1.5 rounded-full bg-site-accent/60 mt-2.5 shrink-0" aria-hidden="true" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── AWARDS ── */}
      <section className="mb-14 pt-10 border-t border-site-border">
        <SectionLabel>Awards and projects</SectionLabel>
        <ul className="flex flex-col gap-2.5">
          {AWARDS.map((a) => (
            <li key={a} className="flex gap-3 text-[15px] leading-relaxed text-site-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-site-accent/60 mt-2.5 shrink-0" aria-hidden="true" />
              {a}
            </li>
          ))}
        </ul>
      </section>

      {/* ── EDUCATION ── */}
      <section className="mb-14 pt-10 border-t border-site-border">
        <SectionLabel>Education</SectionLabel>
        <p className="font-semibold text-site-ink">University of Utah <span className="font-normal text-sm text-site-muted">· Salt Lake City, UT</span></p>
        <p className="text-[15px] text-site-secondary mt-1">B.S. Game Development (Producing Emphasis) · Full Stack Web Development Certificate</p>
      </section>

      {/* ── SKILLS ── */}
      <section className="pt-10 border-t border-site-border">
        <SectionLabel>Skills</SectionLabel>
        <div className="flex flex-col gap-6">
          {SKILLS.map((s) => (
            <div key={s.group}>
              <p className="text-sm font-semibold text-site-ink mb-3">{s.group}</p>
              <ul className="flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <li key={i} className="px-3 py-1.5 rounded-lg bg-site-surface border border-site-border text-sm text-site-secondary">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
