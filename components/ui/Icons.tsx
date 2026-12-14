// Small stroke icons (Lucide-style, 24px grid). Decorative: hidden from screen readers.
type P = { className?: string; size?: number };
const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const IconPresentation = ({ className, size = 22 }: P) => (
  <svg {...base(size)} className={className}><path d="M3 4h18" /><path d="M4 4v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4" /><path d="M12 16v4" /><path d="M8 20h8" /><path d="m8 11 3-3 2 2 3-3" /></svg>
);
export const IconSparkles = ({ className, size = 22 }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /></svg>
);
export const IconGauge = ({ className, size = 22 }: P) => (
  <svg {...base(size)} className={className}><path d="M4 18a8 8 0 1 1 16 0" /><path d="M12 18l4-5" /><path d="M12 18h.01" /></svg>
);
export const IconBuilding =({ className, size = 22 }: P) => (
  <svg {...base(size)} className={className}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M9 21v-4h6v4" /><path d="M8 7h.01M12 7h.01M16 7h.01M8 11h.01M12 11h.01M16 11h.01" /></svg>
);
export const IconLayers = ({ className, size = 22 }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3 2 8l10 5 10-5z" /><path d="m2 13 10 5 10-5" /><path d="m2 18 10 5 10-5" /></svg>
);
export const IconArrowRight = ({ className, size = 18 }: P) => (
  <svg {...base(size)} className={className}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
);
export const IconArrowLeft = ({ className, size = 18 }: P) => (
  <svg {...base(size)} className={className}><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></svg>
);
export const IconMail = ({ className, size = 18 }: P) => (
  <svg {...base(size)} className={className}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);
export const IconLinkedIn = ({ className, size = 18 }: P) => (
  <svg {...base(size)} className={className}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>
);
export const IconFile = ({ className, size = 18 }: P) => (
  <svg {...base(size)} className={className}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h4" /></svg>
);
export const IconCheck = ({ className, size = 18 }: P) => (
  <svg {...base(size)} className={className}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
