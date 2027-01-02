"use client";
import { useEffect, useState } from "react";
import type { Screen } from "@/lib/projects";
import PhoneShot from "@/components/ui/PhoneShot";
import DesktopShot from "@/components/ui/DesktopShot";

/** Cycles through screens every few seconds. Pauses on hover or focus,
 *  and stays still for visitors who prefer reduced motion. */
export default function PhoneCarousel({
  screens,
  labels,
  dotClass,
  restClass = "bg-site-strong hover:bg-site-muted",
  device = "phone",
}: {
  screens: Screen[];
  labels: string[];
  dotClass: string;
  /** Classes for the dots that are not selected. */
  restClass?: string;
  device?: "phone" | "desktop";
}) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % screens.length), 3800);
    return () => clearInterval(t);
  }, [paused, screens.length]);

  return (
    <div
      className={`w-full mx-auto ${device === "desktop" ? "max-w-[620px]" : "max-w-[300px]"}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative">
        {screens.map((s, n) => (
          <div
            key={s.src}
            className={`transition-[opacity,transform] duration-700 ease-out ${n === 0 ? "relative" : "absolute inset-0"} ${
              n === i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
            }`}
            aria-hidden={n !== i}
          >
            {device === "desktop" ? (
              <DesktopShot screen={s} priority={n === 0} sizes="(min-width: 1024px) 540px, 90vw" />
            ) : (
              <PhoneShot screen={s} priority={n === 0} sizes="300px" />
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-center" role="group" aria-label="Choose a screen">
        {screens.map((s, n) => (
          <button
            key={s.src}
            onClick={() => setI(n)}
            aria-label={`Show screen ${n + 1}: ${labels[n]}`}
            aria-pressed={n === i}
            className="flex h-11 min-w-11 items-center justify-center px-1"
          >
            <span className={`block h-2.5 rounded-full transition-all duration-300 ${n === i ? `w-8 ${dotClass}` : `w-2.5 ${restClass}`}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
