import Link from "next/link";
import { SubtleMandala } from "@/components/ui/MandalaBackground";

const PATRON_TYPES = [
  "Global Chief Patron","Country Chief Patron","Global Chapter Patron",
  "Country Patron","International Patron","Supporting Patron",
];

export function PatronCTASection() {
  return (
    <section
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ background:"linear-gradient(135deg,#0d1b4b 0%,#050c24 50%,#0d1b4b 100%)" }}
      aria-labelledby="patron-cta-heading"
    >
      <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none" aria-hidden="true">
        <SubtleMandala size={500} opacity={1} />
      </div>
      <div className="absolute left-0 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none" aria-hidden="true">
        <SubtleMandala size={400} opacity={1} />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px" aria-hidden="true"
        style={{ background:"linear-gradient(90deg,transparent,rgba(200,150,44,0.4),transparent)" }} />

      <div className="section-container text-center">
        <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-4 devanagari">
          ॐ नमो भगवते वासुदेवाय
        </p>
        <h2 id="patron-cta-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight"
          style={{ fontFamily:"'Playfair Display',serif" }}>
          Become Part of a
        </h2>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
          style={{ fontFamily:"'Playfair Display',serif", background:"linear-gradient(135deg,#c8962c,#fbbf24)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
          Spiritual Legacy
        </h2>
        <div className="gold-divider mb-8" />
        <p className="text-white/60 text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-3">
          A patron is not merely a contributor.
        </p>
        <p className="text-white/80 text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-10 italic"
          style={{ fontFamily:"'Playfair Display',serif" }}>
          A patron becomes part of the legacy.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {PATRON_TYPES.map((cat) => (
            <span key={cat} className="rounded-full px-4 py-1.5 text-xs text-white/55"
              style={{ background:"rgba(200,150,44,0.08)", border:"1px solid rgba(200,150,44,0.2)" }}>{cat}</span>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/patrons" className="btn-primary text-sm px-10">Become a Patron</Link>
          <Link href="/patrons#categories" className="btn-secondary text-sm px-8">Explore Patron Categories</Link>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px" aria-hidden="true"
        style={{ background:"linear-gradient(90deg,transparent,rgba(200,150,44,0.4),transparent)" }} />
    </section>
  );
}
