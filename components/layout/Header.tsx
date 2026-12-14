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
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const linkClass = (match: string | null) =>
    `text-[15px] transition-colors ${
      match && pathname.startsWith(match) ? "text-site-ink font-medium" : "text-site-secondary hover:text-site-accent"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md transition-[background-color,border-color] duration-300 border-b ${
        scrolled || open ? "bg-site-bg/85 border-site-border" : "bg-site-bg/0 border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
        <Link href="/" className="font-display font-bold text-lg tracking-tight text-site-ink hover:text-site-accent transition-colors">
          Garrett Young
        </Link>

        <nav aria-label="Main" className="hidden sm:flex items-center gap-7">
          {NAV.map((item) => (
            <Link key={item.label} href={item.href} className={linkClass(item.match)}>
              {item.label}
            </Link>
          ))}
          <a
            href="/resume"
            className="text-[15px] font-medium px-[18px] py-2 rounded-full border border-site-strong text-site-ink hover:border-site-accent hover:text-site-accent transition-colors"
          >
            Résumé
          </a>
        </nav>

        <button
          className="sm:hidden -mr-2 p-2 text-site-ink"
          onClick={() => setOpen(!open)}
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
          <div className="px-6 py-5 flex flex-col gap-5">
            {NAV.map((item) => (
              <Link key={item.label} href={item.href} onClick={() => setOpen(false)} className={linkClass(item.match)}>
                {item.label}
              </Link>
            ))}
            <a href="/resume" className="text-[15px] font-medium px-4 py-2.5 rounded-full border border-site-strong text-site-ink text-center">
              Résumé
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
