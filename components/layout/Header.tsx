"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/#work", label: "Work", match: "/work" },
  { href: "/about", label: "About", match: "/about" },
  { href: "/#contact", label: "Contact", match: null },
];

export default function Header() {
  const pathname = usePathname();
  // The page the menu was opened on, so it closes by itself on any other page.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [scrolled, setScrolled] = useState(false);
  // True while a drenched section (marked data-deep-hero) is still under the header.
  const [overDeep, setOverDeep] = useState(false);
  // Project pages carry a color theme (data-theme on their wrapper); the header
  // takes it too, so its drenched state uses that page's deep color.
  const [theme, setTheme] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const hero = document.querySelector("[data-deep-hero]");
      setOverDeep(!!hero && hero.getBoundingClientRect().bottom > 72);
      setTheme(hero?.closest("[data-theme]")?.getAttribute("data-theme") ?? null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const onDeep = overDeep && !open;

  // Small uppercase, letter-spaced nav (matches the chosen builder style).
  const linkClass = (match: string | null) =>
    `inline-flex min-h-11 items-center text-[13px] uppercase tracking-[0.16em] transition-colors ${
      onDeep
        ? "text-site-ondeep/75 hover:text-site-ondeep"
        : match && pathname.startsWith(match) ? "text-site-ink" : "text-site-ink/75 hover:text-site-accent"
    }`;

  return (
    <header
      className={`${theme ? `theme-${theme} ` : ""}sticky top-0 z-50 backdrop-blur-md transition-[background-color,border-color] duration-300 border-b ${
        onDeep ? (scrolled ? "bg-site-deep/95 border-site-deepline" : "bg-site-deep border-site-deepline") : scrolled || open ? "bg-site-bg/90 border-site-border" : "bg-site-bg border-site-border"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-6">
        <Link href="/" className={`inline-flex min-h-11 items-center text-[13px] font-medium uppercase tracking-[0.16em] transition-colors ${onDeep ? "text-site-ondeep" : "text-site-ink hover:text-site-accent"}`}>
          Garrett Young
        </Link>

        <nav aria-label="Main" className="hidden sm:flex items-center gap-8">
          {NAV.map((item) => (
            <Link key={item.label} href={item.href} className={linkClass(item.match)}>
              {item.label}
            </Link>
          ))}
          <a href="/resume" className={linkClass("/resume")}>
            Résumé
          </a>
        </nav>

        <button
          className={`sm:hidden -mr-3 w-11 h-11 inline-flex items-center justify-center ${onDeep ? "text-site-ondeep" : "text-site-ink"}`}
          onClick={() => setOpenOn(open ? null : pathname)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          <span className="flex flex-col gap-1.5" aria-hidden="true">
            <span className={`block w-5 h-0.5 bg-current transition-transform duration-200 ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block w-5 h-0.5 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-current transition-transform duration-200 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="sm:hidden border-t border-site-border bg-site-bg">
          <div className="px-6 py-3 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link key={item.label} href={item.href} onClick={() => setOpenOn(null)} className={linkClass(item.match)}>
                {item.label}
              </Link>
            ))}
            <a href="/resume" className={linkClass("/resume")}>
              Résumé
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
