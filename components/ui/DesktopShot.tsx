import Image from "next/image";
import type { Screen } from "@/lib/projects";

/** A desktop screenshot in a simple window frame, the wide counterpart of PhoneShot.
 *  Same light/dark handling. */
export default function DesktopShot({
  screen,
  priority = false,
  sizes = "(min-width: 768px) 640px, 90vw",
  className = "",
}: {
  screen: Screen;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const image = (src: string, mode = "") => (
    <Image src={src} alt={screen.alt} fill sizes={sizes} priority={priority} className={`object-cover object-top ${mode}`} />
  );
  return (
    <div className={`rounded-xl bg-[#0E0F12] p-[5px] shadow-[0_24px_48px_-16px_rgba(15,20,30,0.35),0_2px_6px_rgba(15,20,30,0.12)] ring-1 ring-black/10 dark:ring-white/10 ${className}`}>
      <div className="flex gap-1.5 px-2 pt-1 pb-2" aria-hidden="true">
        {[0, 1, 2].map((n) => <span key={n} className="w-2 h-2 rounded-full bg-white/25" />)}
      </div>
      <div className="relative overflow-hidden rounded-lg aspect-[960/660]">
        {screen.srcDark ? (
          <>
            {image(screen.src, "dark:hidden")}
            {image(screen.srcDark, "hidden dark:block")}
          </>
        ) : image(screen.src)}
      </div>
    </div>
  );
}
