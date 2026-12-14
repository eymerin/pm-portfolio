import type { ProjectSlug } from "@/lib/projects";

/** Each app's own logo mark on a tile in its color. */
export default function AppMark({ slug, size = 48 }: { slug: ProjectSlug; size?: number }) {
  const icon = size * 0.62;
  if (slug === "freshprep") {
    return (
      <span className="inline-flex items-center justify-center rounded-[28%] bg-[#1E603C] text-[#E4F2E8] shrink-0" style={{ width: size, height: size }} aria-hidden="true">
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
          <circle cx="20" cy="20" r="16" stroke="#4F9EFF" strokeOpacity="0.45" strokeWidth="2.5" />
          <circle cx="20" cy="20" r="9.5" stroke="#4F9EFF" strokeOpacity="0.8" strokeWidth="2.5" />
          <circle cx="20" cy="20" r="3.5" fill="#4F9EFF" />
        </svg>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center rounded-[28%] bg-[#201F29] ring-2 ring-[#B69CFF] ring-inset shrink-0" style={{ width: size, height: size }} aria-hidden="true">
      <svg width={icon} height={icon} viewBox="0 0 48 48">
        <line x1="24" y1="4" x2="24" y2="10" stroke="#A19DB0" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="24" cy="4" r="3" fill="#D9CCFF" />
        <rect x="8" y="10" width="32" height="30" rx="10" fill="#D9DEE4" />
        <rect x="7" y="15" width="34" height="7" rx="3" fill="#B69CFF" />
        <rect x="11" y="24" width="26" height="13" rx="6" fill="#1B1A23" />
        <circle cx="18" cy="29.5" r="2.6" fill="#B69CFF" />
        <circle cx="30" cy="29.5" r="2.6" fill="#B69CFF" />
        <path d="M19 34 Q24 37 29 34" stroke="#B69CFF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  );
}
