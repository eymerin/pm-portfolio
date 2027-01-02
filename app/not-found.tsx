import Link from "next/link";

export const metadata = { title: "Page not found | Garrett Young" };

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-6 sm:px-8 py-20 sm:py-28">
      <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-site-ink mb-4">That page isn&apos;t here.</h1>
      <p className="text-lg leading-relaxed text-site-secondary mb-8">It may have moved. Here are the two places most people are looking for.</p>
      <div className="flex flex-wrap gap-3">
        <Link href="/#work" className="px-6 py-3 rounded-md bg-site-action text-site-onaction text-[19px] font-bold hover:brightness-110 transition">See my work</Link>
        <Link href="/resume" className="px-6 py-[11px] rounded-md border border-site-strong text-site-ink text-[19px] font-medium hover:border-site-accent hover:text-site-accent transition-colors">Read my résumé</Link>
      </div>
    </div>
  );
}
