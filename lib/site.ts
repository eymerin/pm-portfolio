import type { Metadata } from "next";
import type { ProjectSlug } from "@/lib/projects";

export const SITE = "https://garrettyoungportfolio.vercel.app";
/** The one line that says who this is. It matches the résumé. */
export const ROLE_LINE = "Knowledge Program Analyst, seeking an Associate PM role";

/** A page's title, description, main address and share preview.
 *  The pictures are drawn in app/og/[name]/route.tsx. */
export function pageMeta({ path, title, description, image = "home" }: {
  path: string;
  title: string;
  description: string;
  image?: ProjectSlug | "home";
}): Metadata {
  const full = path === "/" ? title : `${title} | Garrett Young`;
  const images = [{ url: `/og/${image}.png`, width: 1200, height: 630, alt: image === "home" ? "Garrett Young's portfolio" : `${title}, by Garrett Young` }];
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: "Garrett Young", type: "website", locale: "en_US", images },
    twitter: { card: "summary_large_image", title: full, description, images },
  };
}
