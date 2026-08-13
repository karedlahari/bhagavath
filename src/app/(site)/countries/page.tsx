import type { Metadata } from "next";
import Link from "next/link";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { DisclaimerSection } from "@/components/sections/DisclaimerSection";
import { PROPOSED_COUNTRIES, CONTINENT_COLORS } from "@/content/countries";
import { EVENT_CONFIG } from "@/content/config";

export const metadata: Metadata = {
  title: "18 Countries | Bhagavadgita Vishwa Mahotsav 2027",
  description: "Proposed global representation across 18 countries — one chapter, one language, one nation, one wisdom.",
};

export default function CountriesPage() {
  const continents = Array.from(new Set(PROPOSED_COUNTRIES.map((c) => c.continent)));
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg,#020810 0%,#050c24 60%,#0d1b4b 100%)" }}>
        <div className="section-container text-center">
          <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-5">Proposed Global Representation</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif" }}>18 Countries</h1>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif", background: "linear-gradient(135deg,#c8962c,#fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            18 Languages • 18 Chapters
          </h1>
          <div className="gold-divider mb-8" />
          <p className="text-white/60 text-base max-w-2xl mx-auto leading-relaxed mb-6">
            Participating nations will become part of a unique international representation of the Bhagavad Gita.
            Different countries. Different languages. Different cultures. One Gita. One Message. One Humanity.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm"
            style={{ background: "rgba(200,150,44,0.1)", border: "1px solid rgba(200,150,44,0.25)", color: "#fbbf24" }}>
            <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" aria-hidden="true" />
            All representations are proposed — not yet confirmed
          </div>
        </div>
      </section>

      {/* Countries by continent */}
      <SectionWrapper background="dark">
        <div className="section-container">
          {continents.map((continent) => {
            const countries = PROPOSED_COUNTRIES.filter((c) => c.continent === continent);
            return (
              <div key={continent} className="mb-12 last:mb-0">
                <h2 className="text-white/40 text-xs uppercase tracking-widest mb-4 flex items-center gap-3">
                  <span className="h-px flex-1 max-w-[3rem]"
                    style={{ background: (CONTINENT_COLORS[continent] || "#c8962c") + "40" }} aria-hidden="true" />
                  {continent}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {countries.map((country) => (
                    <div key={country.number}
                      className="rounded-2xl p-5 flex items-center gap-4 transition-all duration-200 hover:-translate-y-0.5"
                      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                      <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
                        style={{ background: "rgba(200,150,44,0.1)", border: "1px solid rgba(200,150,44,0.15)" }}
                        aria-hidden="true">{country.flagEmoji}</div>
                      <div className="min-w-0">
                        <p className="text-white font-medium text-sm truncate">{country.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="badge-proposed text-[10px] py-0 px-2">{country.status}</span>
                          <span className="text-white/25 text-[10px]">#{country.number}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* Full table */}
      <SectionWrapper background="navy">
        <div className="section-container">
          <SectionHeading eyebrow="Full List" title="Proposed Country" titleGold="Representation" />
          <div className="overflow-x-auto rounded-2xl" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
            <table className="w-full" aria-label="Proposed country representation">
              <thead>
                <tr style={{ background: "rgba(13,27,75,0.8)" }}>
                  {["#","Country","Continent","Status"].map((h) => (
                    <th key={h} className="text-left px-5 py-4 text-xs uppercase tracking-widest text-white/40 font-semibold" scope="col">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PROPOSED_COUNTRIES.map((c) => (
                  <tr key={c.number} className="border-t border-white/5 transition-colors hover:bg-white/[0.02]">
                    <td className="px-5 py-3.5 text-white/30 text-sm font-mono">{String(c.number).padStart(2,"0")}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <span className="text-xl" aria-hidden="true">{c.flagEmoji}</span>
                        <span className="text-white/80 text-sm font-medium">{c.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-white/40 text-sm">{c.continent}</td>
                    <td className="px-5 py-3.5"><span className="badge-proposed">{c.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-white/30 text-sm italic mt-8 max-w-2xl mx-auto leading-relaxed">
            {EVENT_CONFIG.disclaimer.countries}
          </p>
        </div>
      </SectionWrapper>

      <section className="py-16" style={{ background: "#020810" }}>
        <div className="section-container text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/participate#international" className="btn-primary text-sm">Express International Interest</Link>
            <Link href="/contact" className="btn-secondary text-sm">Country Coordination Enquiry</Link>
          </div>
        </div>
      </section>
      <DisclaimerSection />
    </>
  );
}
