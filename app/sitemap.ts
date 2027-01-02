import type { MetadataRoute } from "next";
import { ALL_PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies = ALL_PROJECTS.flatMap((p) => (p.caseStudy && p.caseStudy !== "soon" ? [p.caseStudy] : []));
  return ["/", "/about", "/resume", ...ALL_PROJECTS.map((p) => `/work/${p.slug}`), ...caseStudies].map((path) => ({ url: `${SITE}${path === "/" ? "" : path}` }));
}
