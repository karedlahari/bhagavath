"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAVIGATION } from "@/content/config";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setIsMobileOpen(false); }, [pathname]);
  useEffect(() => { document.body.style.overflow = isMobileOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [isMobileOpen]);

  return (
    <>
      <header role="banner" className={cn("absolutetop-0 left-0 right-0 z-50 transition-all duration-500", isScrolled ? "bg-navy-900/95 backdrop-blur-md border-b border-white/5 shadow-navy py-2" : "bg-transparent py-4")}>
        <div className="section-container">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded" aria-label="Bhagavadgita Vishwa Mahotsav 2027 - Home">
              <span className="text-gold-400 text-[20px] tracking-[0.2em] uppercase font-medium devanagari  mr-3" aria-hidden="true">ॐ</span>

              <div className="flex flex-col">
              <span className="font-serif text-white font-bold text-lg leading-tight">Bhagavadgita</span>
              <span className="font-serif text-gold-400 text-sm leading-none">Vishwa Mahotsav </span>
              </div>
            </Link>

            <nav className="hidden xl:flex items-center gap-1" role="navigation" aria-label="Main navigation">
              {NAVIGATION.map((item) => (
                <Link key={item.href} href={item.href} className={cn("px-3 py-2 text-xs uppercase tracking-wider font-medium transition-colors duration-200 rounded", pathname === item.href ? "text-gold-400" : "text-white/70 hover:text-white")} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Link href="/patrons" className="hidden md:inline-flex btn-primary text-xs py-2.5 px-5 no-underline" aria-label="Become a Patron">Become a Patron</Link>
              <button type="button" className="xl:hidden p-2 text-white/80 hover:text-white transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500" onClick={() => setIsMobileOpen(!isMobileOpen)} aria-expanded={isMobileOpen} aria-controls="mobile-menu" aria-label={isMobileOpen ? "Close menu" : "Open menu"}>
                {isMobileOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={cn("fixed inset-0 z-40 xl:hidden transition-opacity duration-300", isMobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none")} aria-hidden={!isMobileOpen}>
        <div className="absolute inset-0 bg-navy-950/95 backdrop-blur-lg" onClick={() => setIsMobileOpen(false)} />
        <div className={cn("absolute right-0 top-0 bottom-0 w-full max-w-sm bg-navy-900 border-l border-white/5 flex flex-col transition-transform duration-300", isMobileOpen ? "translate-x-0" : "translate-x-full")}>
          <div className="flex items-center justify-between p-6 border-b border-white/5">
            <span className="font-serif text-white text-lg">Navigation</span>
            <button type="button" onClick={() => setIsMobileOpen(false)} className="p-2 text-white/60 hover:text-white transition-colors rounded" aria-label="Close menu"><X className="w-5 h-5" aria-hidden="true" /></button>
          </div>
          <nav className="flex-1 overflow-y-auto p-6" aria-label="Mobile navigation">
            <ul className="space-y-1" role="list">
              {NAVIGATION.map((item) => (
                <li key={item.href}><Link href={item.href} className={cn("block px-4 py-3 rounded-xl text-sm uppercase tracking-wider font-medium transition-all duration-200", pathname === item.href ? "bg-gold-500/10 text-gold-400 border border-gold-500/20" : "text-white/70 hover:text-white hover:bg-white/5")} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link></li>
              ))}
            </ul>
            <div className="mt-8 space-y-3">
              <Link href="/patrons" className="btn-primary w-full text-center text-sm py-3">Become a Patron</Link>
              <Link href="/partners" className="btn-secondary w-full text-center text-sm py-3">Partner with Us</Link>
            </div>
          </nav>
          <div className="p-6 border-t border-white/5 text-center">
            <p className="text-gold-400 text-xs devanagari mb-1">ॐ नमो भगवते वासुदेवाय</p>
            <p className="text-white/40 text-xs">18 Countries • 18 Languages • 18 Chapters</p>
          </div>
        </div>
      </div>
    </>
  );
}
