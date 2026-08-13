import Link from "next/link";
import { NAVIGATION, EVENT_CONFIG } from "@/content/config";

export function Footer() {
  const year = new Date().getFullYear();
  const footerCols = [
    { heading: "Navigate", links: NAVIGATION.slice(0, 6) },
    { heading: "Participate", links: [{ label: "Become a Patron", href: "/patrons" }, { label: "Partner with Us", href: "/partners" }, { label: "International Participation", href: "/participate#international" }, { label: "Volunteer", href: "/participate#volunteer" }, { label: "Digital Participation", href: "/participate#digital" }, { label: "Attend the Mahotsav", href: "/participate" }] },
    { heading: "Information", links: [{ label: "About", href: "/about" }, { label: "18 Countries", href: "/countries" }, { label: "Programme", href: "/programme" }, { label: "FAQ", href: "/about#faq" }, { label: "Contact", href: "/contact" }, { label: "Media", href: "/media" }] },
  ];
  return (
    <footer role="contentinfo" className="bg-navy-950 border-t border-white/5">
      <div className="section-container py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="text-gold-400 text-xs tracking-[0.25em] uppercase devanagari mb-3">ॐ नमो भगवते वासुदेवाय</p>
            <h2 className="font-serif text-white text-2xl font-bold leading-tight mb-1">Bhagavadgita</h2>
            <h2 className="font-serif text-gold-400 text-xl font-bold leading-tight mb-4">Vishwa Mahotsav – 2027</h2>
            <p className="text-white/60 text-sm italic mb-6">One Journey – Recitation to Realization</p>
            <div className="space-y-4 mb-8">
              {[{ label: "Global Curtain Raiser", date: "20 December 2026", dim: true }, { label: "Main Global Event", date: "06 February 2027", sub: "Hyderabad • Telangana • India", dim: false }].map((e) => (
                <div key={e.label} className="flex items-start gap-3">
                  <div className={`w-1 min-h-[2.5rem] rounded-full flex-shrink-0 mt-1 ${e.dim ? "bg-gold-500/30" : "bg-gold-500/60"}`} />
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-wider mb-0.5">{e.label}</p>
                    <p className="text-white text-sm font-medium">{e.date}</p>
                    {e.sub && <p className="text-gold-400 text-xs">{e.sub}</p>}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/patrons" className="btn-primary text-xs py-2.5 px-5">Become a Patron</Link>
              <Link href="/contact" className="btn-secondary text-xs py-2.5 px-5">Contact Us</Link>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {footerCols.map((col) => (
                <div key={col.heading}>
                  <h3 className="text-gold-400 text-xs uppercase tracking-widest font-semibold mb-4">{col.heading}</h3>
                  <ul className="space-y-2.5" role="list">
                    {col.links.map((l) => (
                      <li key={l.href}><Link href={l.href} className="text-white/50 hover:text-white text-sm transition-colors duration-200">{l.label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 py-6" style={{ background: "linear-gradient(90deg, rgba(13,27,75,0.8), rgba(5,12,36,1), rgba(13,27,75,0.8))" }}>
        <div className="section-container">
          <p className="text-center text-white/40 text-sm tracking-[0.15em]">
            <span className="text-gold-400/80">18 Countries</span><span className="mx-3">•</span>
            <span className="text-gold-400/80">18 Languages</span><span className="mx-3">•</span>
            <span className="text-gold-400/80">18 Chapters</span><span className="mx-3">•</span>One Universal Wisdom
          </p>
        </div>
      </div>
      <div className="border-t border-white/5 py-5">
        <div className="section-container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-xs text-center md:text-left">© {year} Bhagavadgita Vishwa Mahotsav – 2027. Event Ideation & Execution by <span className="text-gold-400/60">Propel Forge</span>.</p>
            <nav className="flex items-center gap-5" aria-label="Legal navigation">
              <Link href="/disclaimer" className="text-white/30 hover:text-white/60 text-xs transition-colors">Disclaimer</Link>
              <Link href="/privacy" className="text-white/30 hover:text-white/60 text-xs transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="text-white/30 hover:text-white/60 text-xs transition-colors">Terms</Link>
            </nav>
          </div>
          <div className="mt-4 pt-4 border-t border-white/5">
            <p className="text-white/20 text-[11px] text-center leading-relaxed max-w-4xl mx-auto">{EVENT_CONFIG.disclaimer.main} {EVENT_CONFIG.disclaimer.participation}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
