import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies = PROJECTS.flatMap((p) => (p.caseStudy && p.caseStudy !== "soon" ? [p.caseStudy] : []));
  return ["/", "/about", "/resume", ...PROJECTS.map((p) => `/work/${p.slug}`), ...caseStudies].map((path) => ({ url: `${SITE}${path === "/" ? "" : path}` }));
}
