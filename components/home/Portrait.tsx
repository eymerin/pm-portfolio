import Image from "next/image";

/** Hero portrait. To use a real photo, put it in public/ (for example
 *  public/garrett.jpg, ideally 4:5 and at least 800px wide) and set PHOTO. */
const PHOTO: string | null = null;

export default function Portrait() {
  return (
    <div className="relative w-full max-w-[380px] mx-auto">
      <div className="absolute -inset-3 rounded-[36px] bg-gradient-to-br from-fp-tint via-mp-tint to-bb-tint opacity-80 blur-xl" aria-hidden="true" />
      <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden bg-site-slot border border-site-border">
        {PHOTO ? (
          <Image src={PHOTO} alt="Garrett Young" fill priority sizes="380px" className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-site-tint to-site-slot">
            <span className="font-display font-extrabold text-[96px] leading-none tracking-tight text-site-accent/80" aria-hidden="true">GY</span>
            <span className="sr-only">Garrett Young</span>
          </div>
        )}
      </div>
    </div>
  );
}
