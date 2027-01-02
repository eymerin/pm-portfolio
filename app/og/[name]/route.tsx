import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import AppMark from "@/components/ui/AppMark";
import { ALL_PROJECTS, PROJECTS, getProject, type Project } from "@/lib/projects";
import { ROLE_LINE } from "@/lib/site";

// The pictures that show when a page is shared: /og/home.png and one per project, drawn at build time.
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => ["home", ...ALL_PROJECTS.map((p) => p.slug)].map((slug) => ({ name: `${slug}.png` }));

/** Each theme's deep color, hero text and accent, from app/globals.css (light). */
const DEEP: Record<Project["color"] | "home", [string, string]> = {
  home: ["#113264", "#8EC8F6"],
  ub: ["#113264", "#8EC8F6"],
  fp: ["#06400F", "#9DD19E"],
  mp: ["#18191B", "#EDEEF0"],
  bb: ["#2F265F", "#C2B5F5"],
  hb: ["#0F1E30", "#70B8FF"],
  nt: ["#272962", "#B8BAF8"],
};

const Mark = ({ slug, size }: { slug: Project["slug"]; size: number }) => (
  <div style={{ display: "flex", width: size, height: size, borderRadius: size * 0.28, overflow: "hidden" }}>{AppMark({ slug, size })}</div>
);

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const project = getProject((await params).name.replace(/\.png$/, ""));
  const [deep, accent] = DEEP[project?.color ?? "home"];
  const frame = { width: "100%", height: "100%", display: "flex", background: deep, color: "#FCFCFD", padding: 72 } as const;
  const size = { width: 1200, height: 630 };

  if (!project) {
    return new ImageResponse(
      (
        <div style={{ ...frame, flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 30, lineHeight: 1.4 }}>
            <span>Garrett Young</span>
            <span style={{ color: accent }}>{ROLE_LINE}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.05, letterSpacing: -3 }}>
            <span>I turn user problems into</span>
            <span style={{ color: accent }}>shipped products.</span>
          </div>
          <div style={{ display: "flex", gap: 16 }}>{PROJECTS.map((p) => <Mark key={p.slug} slug={p.slug} size={64} />)}</div>
        </div>
      ),
      size
    );
  }

  const desktop = project.device === "desktop";
  const shot = await readFile(join(process.cwd(), "public", project.screens[0].src), "base64");
  const [w, h] = desktop ? [640, 440] : [300, 649];
  return new ImageResponse(
    (
      <div style={{ ...frame, paddingRight: 0, justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: desktop ? 500 : 640 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <Mark slug={project.slug} size={96} />
            <span style={{ fontSize: 72, marginTop: 28, letterSpacing: -2 }}>{project.name}</span>
            <span style={{ fontSize: 34, lineHeight: 1.3, marginTop: 16, color: accent }}>{project.line}</span>
          </div>
          <span style={{ fontSize: 26 }}>Garrett Young</span>
        </div>
        <div style={{ display: "flex", marginRight: desktop ? -90 : 110, marginTop: desktop ? 20 : 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src={`data:image/png;base64,${shot}`} width={w} height={h} style={{ borderRadius: desktop ? 14 : 36, border: "6px solid #0E0F12" }} />
        </div>
      </div>
    ),
    size
  );
}
