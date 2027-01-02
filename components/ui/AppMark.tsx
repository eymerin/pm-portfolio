import type { ReactNode } from "react";
import type { ProjectSlug } from "@/lib/projects";

/* FreshPrep, MakePerfect, Brobot and Hub are each app's current launcher icon, copied from its
   Android project (108-unit canvas, cropped to the middle 72 as Android does). When an app's icon
   changes, change it here: every page draws its marks from this file. No Trouble's is its favicon.
   UserBase has no icon of its own, so its mark is drawn here. So is Privacy Controls', which covers all five apps. */
const MARKS: Record<ProjectSlug, { viewBox: string; art: ReactNode }> = {
  freshprep: {
    viewBox: "18 18 72 72",
    art: (
      <>
        <rect x="18" y="18" width="72" height="72" fill="#193B2D" />
        <g transform="translate(54 42) scale(.62) translate(-54 -54)" fill="#3DD68C">
          <path d="M54 88V62" stroke="#3DD68C" strokeWidth="7" strokeLinecap="round" />
          <path d="M54 68C52 51 41 44 27 45C28 59 38 69 54 68Z" />
          <path d="M54 63C52 44 64 33 81 34C82 51 72 62 54 63Z" />
        </g>
        <path d="M31 60H77A23 21 0 0 1 31 60Z" fill="#ECEEED" stroke="#ECEEED" strokeWidth="3" strokeLinejoin="round" />
      </>
    ),
  },
  makeperfect: {
    viewBox: "18 18 72 72",
    art: (
      <>
        <rect x="18" y="18" width="72" height="72" fill="#EE2E24" />
        <circle cx="54" cy="54" r="26" fill="#ECEEED" />
        <circle cx="54" cy="54" r="16" fill="#EE2E24" />
        <path d="M54 54L69 39" stroke="#360D0A" strokeWidth="6" strokeLinecap="round" />
        <path d="M65 43V35L73 27V35H81L73 43Z" fill="#360D0A" stroke="#360D0A" strokeWidth="2.5" strokeLinejoin="round" />
      </>
    ),
  },
  brobot: {
    viewBox: "0 0 72 72",
    art: (
      <>
        <rect width="72" height="72" fill="#1F2329" />
        <rect x="1.5" y="1.5" width="69" height="69" rx="18.7" fill="none" stroke="#BAA7FF" strokeWidth="3" />
        <g transform="translate(36 35.5) scale(1.02) translate(-24 -22)">
          <line x1="24" y1="3" x2="24" y2="10" stroke="#9AA1AC" strokeWidth="2.5" />
          <circle cx="24" cy="3" r="3.3" fill="#FFA31A" />
          <path d="M40 17L47 12L46 19.5ZM40 19L48 22L42.5 24.5Z" fill="#BAA7FF" />
          <rect x="8" y="10" width="32" height="30" rx="10" fill="#D9DEE4" />
          <rect x="7" y="15" width="34" height="7" rx="3" fill="#BAA7FF" />
          <rect x="11" y="24" width="26" height="13" rx="6" fill="#15171C" />
          <circle cx="11" cy="32" r="2.2" fill="#FFA31A" fillOpacity="0.6" />
          <circle cx="37" cy="32" r="2.2" fill="#FFA31A" fillOpacity="0.6" />
          <circle cx="18" cy="29" r="2.7" fill="#BAA7FF" />
          <circle cx="30" cy="29" r="2.7" fill="#BAA7FF" />
          <path d="M19 33Q24 36.5 29 33" stroke="#BAA7FF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </g>
      </>
    ),
  },
  hub: {
    viewBox: "18 18 72 72",
    art: (
      <>
        <rect x="18" y="18" width="72" height="72" fill="#0F1E30" />
        <path d="M54 54L38 38M54 54L70 38M54 54L38 70M54 54L70 70" stroke="#70B8FF" strokeWidth="3.5" strokeLinecap="round" />
        {/* One dot for each app: Brobot, FreshPrep, Recipe Swipe and MakePerfect. */}
        <circle cx="38" cy="38" r="6" fill="#BAA7FF" />
        <circle cx="70" cy="38" r="6" fill="#3DD68C" />
        <circle cx="38" cy="70" r="6" fill="#FFA057" />
        <circle cx="70" cy="70" r="6" fill="#EE2E24" />
        <circle cx="54" cy="54" r="10" fill="#70B8FF" />
      </>
    ),
  },
  "no-trouble": {
    viewBox: "0 0 32 32",
    art: (
      <>
        <rect width="32" height="32" fill="#4F46E5" />
        <g transform="translate(4 4)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
        </g>
      </>
    ),
  },
  privacy: {
    viewBox: "0 0 24 24",
    art: (
      <>
        <rect width="24" height="24" fill="#0D74CE" />
        <path d="M12 4.5L18 6.8V11.6C18 15.3 15.5 18.2 12 19.5C8.5 18.2 6 15.3 6 11.6V6.8Z" fill="#fff" />
        <path d="M9.3 11.9L11.3 13.9L14.9 10.2" stroke="#0D74CE" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </>
    ),
  },
  userbase: {
    viewBox: "-7.36 -7.36 38.72 38.72",
    art: (
      <>
        <rect x="-7.36" y="-7.36" width="38.72" height="38.72" fill="#1B64BE" />
        <g fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round">
          <circle cx="12" cy="8" r="3" />
          <path d="M6.5 19 C6.5 15.5 9 14 12 14 C15 14 17.5 15.5 17.5 19" />
          <path d="M5.5 11.5 A2.3 2.3 0 0 1 5.5 7 M2.5 17 C2.5 15.6 3.2 14.6 4.4 14.1" strokeDasharray="1.2 2.2" />
          <path d="M18.5 11.5 A2.3 2.3 0 0 0 18.5 7 M21.5 17 C21.5 15.6 20.8 14.6 19.6 14.1" strokeDasharray="1.2 2.2" />
        </g>
      </>
    ),
  },
};

export default function AppMark({ slug, size = 48 }: { slug: ProjectSlug; size?: number }) {
  const { viewBox, art } = MARKS[slug];
  return (
    <svg className="shrink-0 rounded-[28%]" width={size} height={size} viewBox={viewBox} aria-hidden="true">
      {art}
    </svg>
  );
}
