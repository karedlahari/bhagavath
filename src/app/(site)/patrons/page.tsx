import type { Metadata } from "next";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { SubtleMandala } from "@/components/ui/MandalaBackground";
import { DisclaimerSection } from "@/components/sections/DisclaimerSection";
import { PatronForm } from "@/components/forms/PatronForm";
import { PATRON_CATEGORIES, PATRON_SUPPORT_AREAS, PATRON_ASSOCIATION_BENEFITS, PATRON_DISCLAIMER } from "@/content/patrons";

export const metadata: Metadata = {
  title: "Become a Patron | Bhagavadgita Vishwa Mahotsav 2027",
  description:
    "Join the Global Patron Programme — become part of a spiritual legacy. Bhagavadgita Vishwa Mahotsav 2027.",
};

export default function PatronsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg,#020810 0%,#050c24 60%,#0d1b4b 100%)" }}>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none" aria-hidden="true">
          <SubtleMandala size={500} opacity={1} />
        </div>
        <div className="section-container text-center">
          <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-5">Global Patron Programme</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif" }}>Become Part of a</h1>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif", background: "linear-gradient(135deg,#c8962c,#fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Spiritual Legacy
          </h1>
          <div className="gold-divider mb-8" />
          <p className="text-white/65 text-lg max-w-2xl mx-auto leading-relaxed mb-6">
            Bhagavadgita Vishwa Mahotsav invites visionary individuals, families, philanthropists, business leaders
            and institutions to become patrons of an international spiritual movement.
          </p>
          <div className="inline-flex items-center gap-3 rounded-2xl px-6 py-4"
            style={{ background: "rgba(200,150,44,0.08)", border: "1px solid rgba(200,150,44,0.2)" }}>
            <span className="text-white/80 font-semibold" style={{ fontFamily: "'Playfair Display',serif" }}>
              A patron is not merely a contributor. A patron becomes part of the legacy.
            </span>
          </div>
        </div>
      </section>

      {/* Support areas */}
      <SectionWrapper background="navy">
        <div className="section-container">
          <SectionHeading eyebrow="Purpose" title="What Patron Support Enables" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {PATRON_SUPPORT_AREAS.map((area) => (
              <div key={area} className="rounded-xl px-4 py-3 text-center text-sm text-white/60 transition-all hover:border-gold-500/20"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                {area}
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Categories */}
      <SectionWrapper background="dark" id="categories">
        <div className="section-container">
          <SectionHeading eyebrow="Patron Categories" title="Choose Your" titleGold="Association" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {PATRON_CATEGORIES.map((cat, i) => (
              <div key={cat.id} className="rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: i === 0 ? "linear-gradient(135deg,rgba(200,150,44,0.15),rgba(13,27,75,0.8))" : "rgba(255,255,255,0.03)",
                  border: i === 0 ? "1px solid rgba(200,150,44,0.35)" : "1px solid rgba(255,255,255,0.07)",
                }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(200,150,44,0.15)", border: "1px solid rgba(200,150,44,0.3)" }}>
                    <span className="text-xs font-bold" style={{ color: "#c8962c", fontFamily: "'Playfair Display',serif" }}>{cat.tier}</span>
                  </div>
                  {i === 0 && <span className="text-[10px] uppercase tracking-widest font-semibold rounded-full px-2 py-0.5"
                    style={{ background: "rgba(200,150,44,0.2)", color: "#fbbf24", border: "1px solid rgba(200,150,44,0.3)" }}>Flagship</span>}
                </div>
                <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: "'Playfair Display',serif" }}>{cat.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{cat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Benefits */}
      <SectionWrapper background="gradient">
        <div className="section-container">
          <SectionHeading eyebrow="Why Become a Patron?" title="Patron" titleGold="Association"
            subtitle="Depending on the category and applicable guidelines, patron association may include:" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-6">
            {PATRON_ASSOCIATION_BENEFITS.map((b) => (
              <div key={b} className="flex items-center gap-2 rounded-xl px-4 py-3"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400/60 flex-shrink-0" aria-hidden="true" />
                <span className="text-white/60 text-xs">{b}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-white/25 text-xs italic max-w-2xl mx-auto">{PATRON_DISCLAIMER}</p>
        </div>
      </SectionWrapper>

      {/* Form */}
      <SectionWrapper background="navy" id="patron-form">
        <div className="section-container">
          <div className="max-w-2xl mx-auto">
            <SectionHeading eyebrow="Patron Enquiry" title="Submit Your Patron" titleGold="Request"
              subtitle="Fill in the form and our team will connect with you." />
            <div className="rounded-3xl p-6 md:p-10"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <PatronForm />
            </div>
          </div>
        </div>
      </SectionWrapper>
      <DisclaimerSection />
    </>
  );
}
