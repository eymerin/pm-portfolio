import type { ProjectSlug } from "@/lib/projects";

/** Each app's own logo mark on a tile in its color. UserBase and Hub have no logo yet, so theirs are drawn here. */
export default function AppMark({ slug, size = 48 }: { slug: ProjectSlug; size?: number }) {
  const icon = size * 0.62;
  if (slug === "freshprep") {
    return (
      <span className="inline-flex items-center justify-center rounded-[28%] bg-[#1FAB37] text-white shrink-0" style={{ width: size, height: size }} aria-hidden="true">
        <svg width={icon} height={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21 V13" />
          <path d="M12 16 C10 14 7 14 5 15 C6 18 9 18 12 16Z" />
          <path d="M12 13 C14 11 17 11 19 12 C18 15 15 15 12 13Z" />
          <path d="M12 13 C12 11 13 9 12 7" />
        </svg>
      </span>
    );
  }
  if (slug === "makeperfect") {
    return (
      <span className="inline-flex items-center justify-center rounded-[28%] bg-[#0B0B0B] shrink-0" style={{ width: size, height: size }} aria-hidden="true">
        <svg width={icon} height={icon} viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="16" stroke="#E5484D" strokeOpacity="0.45" strokeWidth="2.5" />
          <circle cx="20" cy="20" r="9.5" stroke="#E5484D" strokeOpacity="0.8" strokeWidth="2.5" />
          <circle cx="20" cy="20" r="3.5" fill="#E5484D" />
        </svg>
      </span>
    );
  }
  if (slug === "userbase") {
    return (
      <span className="inline-flex items-center justify-center rounded-[28%] bg-[#1B64BE] text-white shrink-0" style={{ width: size, height: size }} aria-hidden="true">
        <svg width={icon} height={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <circle cx="12" cy="8" r="3" />
          <path d="M6.5 19 C6.5 15.5 9 14 12 14 C15 14 17.5 15.5 17.5 19" />
          <path d="M5.5 11.5 A2.3 2.3 0 0 1 5.5 7 M2.5 17 C2.5 15.6 3.2 14.6 4.4 14.1" strokeDasharray="1.2 2.2" />
          <path d="M18.5 11.5 A2.3 2.3 0 0 0 18.5 7 M21.5 17 C21.5 15.6 20.8 14.6 19.6 14.1" strokeDasharray="1.2 2.2" />
        </svg>
      </span>
    );
  }
  if (slug === "hub") {
    return (
      <span className="inline-flex items-center justify-center rounded-[28%] bg-[#18191B] ring-2 ring-[#29A383] ring-inset shrink-0" style={{ width: size, height: size }} aria-hidden="true">
        <svg width={icon} height={icon} viewBox="0 0 24 24" fill="none" stroke="#1FD8A4" strokeWidth="1.6" strokeLinecap="round">
          <path d="M12 12 L5.5 5.5 M12 12 L18.5 5.5 M12 12 L5.5 18.5 M12 12 L18.5 18.5" strokeOpacity="0.6" />
          <circle cx="12" cy="12" r="3.4" fill="#1FD8A4" stroke="none" />
          <g fill="#EDEEF0" stroke="none"><circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /></g>
        </svg>
      </span>
    );
  }
  if (slug === "no-trouble") {
    return (
      <span className="inline-flex items-center justify-center rounded-[28%] bg-[#4F46E5] text-white shrink-0" style={{ width: size, height: size }} aria-hidden="true">
        <svg width={icon} height={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
        </svg>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center rounded-[28%] bg-[#201F29] ring-2 ring-[#BAA7FF] ring-inset shrink-0" style={{ width: size, height: size }} aria-hidden="true">
      <svg width={icon} height={icon} viewBox="0 0 48 48">
        <line x1="24" y1="4" x2="24" y2="10" stroke="#A19DB0" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="24" cy="4" r="3" fill="#E2DDFE" />
        <rect x="8" y="10" width="32" height="30" rx="10" fill="#D9DEE4" />
        <rect x="7" y="15" width="34" height="7" rx="3" fill="#BAA7FF" />
        <rect x="11" y="24" width="26" height="13" rx="6" fill="#1B1A23" />
        <circle cx="18" cy="29.5" r="2.6" fill="#BAA7FF" />
        <circle cx="30" cy="29.5" r="2.6" fill="#BAA7FF" />
        <path d="M19 34 Q24 37 29 34" stroke="#BAA7FF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  );
}
