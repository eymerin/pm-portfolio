import Image from "next/image";
import type { Screen } from "@/lib/projects";

/** A screenshot in a simple phone frame. Width is set by the parent.
 *  If the screen has a dark-mode capture, it shows whichever matches the
 *  visitor's light/dark setting. */
export default function PhoneShot({
  screen,
  priority = false,
  sizes = "(min-width: 1024px) 280px, 60vw",
  className = "",
}: {
  screen: Screen;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[2rem] bg-[#0E0F12] p-[6px] shadow-[0_24px_48px_-16px_rgba(15,20,30,0.35),0_2px_6px_rgba(15,20,30,0.12)] ring-1 ring-black/10 dark:ring-white/10 ${className}`}
    >
      <div className="relative overflow-hidden rounded-[1.65rem] aspect-[390/844]">
        {screen.srcDark ? (
          <>
            <Image src={screen.src} alt={screen.alt} fill sizes={sizes} priority={priority} className="object-cover object-top dark:hidden" />
            <Image src={screen.srcDark} alt={screen.alt} fill sizes={sizes} priority={priority} className="object-cover object-top hidden dark:block" />
          </>
        ) : (
          <Image src={screen.src} alt={screen.alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
        )}
      </div>
    </div>
  );
}
