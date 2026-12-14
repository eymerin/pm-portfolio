import Link from "next/link";
import { CONTACT } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="border-t border-site-border">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-site-muted">
        <p>
          <span className="font-display font-semibold text-site-ink">Garrett Young</span> · Product Manager
        </p>
        <div className="flex items-center gap-6">
          <a href={`mailto:${CONTACT.email}`} className="hover:text-site-accent transition-colors">Email</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-site-accent transition-colors">LinkedIn</a>
          <Link href="/resume" className="hover:text-site-accent transition-colors">Résumé</Link>
        </div>
      </div>
    </footer>
  );
}
