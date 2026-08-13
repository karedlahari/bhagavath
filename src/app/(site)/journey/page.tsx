import type { Metadata } from "next";
import Link from "next/link";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { DisclaimerSection } from "@/components/sections/DisclaimerSection";
import { SubtleMandala } from "@/components/ui/MandalaBackground";
import { JOURNEY_STAGES } from "@/content/vision";
import { CURTAIN_RAISER_PARTICIPANTS, MAIN_EVENT_FEATURES } from "@/content/programme";
import { EVENT_CONFIG } from "@/content/config";

export const metadata: Metadata = {
  title: "Global Journey | Bhagavadgita Vishwa Mahotsav 2027",
  description:
    "The global journey from Recitation to Realization — from the Global Curtain Raiser on 20 December 2026 to the Grand Mahotsav on 06 February 2027 in Hyderabad.",
};

export default function JourneyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg,#020810 0%,#050c24 60%,#0d1b4b 100%)" }}>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none" aria-hidden="true">
          <SubtleMandala size={500} opacity={1} />
        </div>
        <div className="section-container text-center">
          <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-5">The Global Journey</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif" }}>One Extraordinary Journey</h1>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif", background: "linear-gradient(135deg,#c8962c,#fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Recitation to Realization
          </h1>
          <div className="gold-divider mb-8" />
          <p className="text-white/60 text-base max-w-2xl mx-auto leading-relaxed">
            The journey begins with sacred recitation and moves through reflection, realization and
            transformation — culminating in a grand global gathering in Hyderabad, India.
          </p>
        </div>
      </section>

      {/* Spiritual stages */}
      <SectionWrapper background="navy">
        <div className="section-container">
          <SectionHeading
            eyebrow="The Spiritual Journey"
            title="Four Stages of"
            titleGold="Transformation"
            subtitle="Bhagavadgita Vishwa Mahotsav seeks to take participants through a deeper spiritual journey."
          />
          <div className="space-y-6 max-w-3xl mx-auto">
            {JOURNEY_STAGES.map((stage, i) => (
              <div key={stage.id} className="rounded-2xl p-6 md:p-8"
                style={{ background: `rgba(200,${150 - i * 15},44,0.07)`, border: `1px solid rgba(200,${150 - i * 15},44,0.2)` }}>
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `rgba(200,${150 - i * 15},44,0.15)`, border: `2px solid rgba(200,${150 - i * 15},44,0.35)` }}>
                    <span className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display',serif", color: "#c8962c" }}>{stage.step}</span>
                  </div>
                  <div>
                    <p className="text-gold-400/60 text-xs uppercase tracking-widest mb-1">Stage {stage.step}</p>
                    <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display',serif" }}>{stage.title}</h3>
                    <p className="text-white/50 text-sm font-medium uppercase tracking-wider mb-3">{stage.description}</p>
                    <p className="text-white/60 text-sm leading-relaxed">{stage.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Timeline */}
      <SectionWrapper background="dark">
        <div className="section-container">
          <SectionHeading eyebrow="Global Timeline" title="The Path to" titleGold="Hyderabad" />
          <div className="max-w-3xl mx-auto">
            {/* Event 1 */}
            <div className="rounded-3xl p-6 md:p-10 mb-4"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex items-center gap-3 mb-4">
                <span className="rounded-full px-3 py-1 text-xs uppercase tracking-widest font-semibold"
                  style={{ background: "rgba(200,150,44,0.1)", color: "#fbbf24", border: "1px solid rgba(200,150,44,0.2)" }}>Step 1</span>
                <span className="text-white/40 text-xs">{EVENT_CONFIG.curtainRaiser.displayDate}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display',serif" }}>{EVENT_CONFIG.curtainRaiser.label}</h3>
              <p className="text-white/55 text-sm leading-relaxed mb-6">
                The Global Curtain Raiser will mark the formal international beginning of the journey towards
                Bhagavadgita Vishwa Mahotsav – 2027.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {CURTAIN_RAISER_PARTICIPANTS.map((p) => (
                  <div key={p} className="flex items-center gap-2 text-xs text-white/45">
                    <span className="w-1 h-1 rounded-full bg-gold-500/50 flex-shrink-0" aria-hidden="true" />{p}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center my-6" aria-hidden="true">
              <div className="flex flex-col items-center gap-1">
                <div className="w-px h-10" style={{ background: "linear-gradient(180deg,rgba(200,150,44,0.3),rgba(200,150,44,0.8))" }} />
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M6 8L0 0h12L6 8z" fill="#c8962c" fillOpacity="0.7" /></svg>
              </div>
            </div>

            {/* Event 2 */}
            <div className="rounded-3xl p-6 md:p-10"
              style={{ background: "linear-gradient(135deg,rgba(200,150,44,0.1),rgba(13,27,75,0.8))", border: "1px solid rgba(200,150,44,0.25)" }}>
              <div className="flex items-center gap-3 mb-4">
                <span className="rounded-full px-3 py-1 text-xs uppercase tracking-widest font-semibold"
                  style={{ background: "rgba(200,150,44,0.2)", color: "#fbbf24", border: "1px solid rgba(200,150,44,0.35)" }}>Step 2</span>
                <span className="text-gold-400/60 text-xs">{EVENT_CONFIG.mainEvent.displayDate}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display',serif" }}>{EVENT_CONFIG.mainEvent.label}</h3>
              <p className="text-gold-400/70 text-sm mb-4">{EVENT_CONFIG.mainEvent.locationShort}</p>
              <p className="text-white/55 text-sm leading-relaxed mb-6">
                The culmination of the global journey. A magnificent spiritual and cultural congregation bringing
                together India and the world through the eternal wisdom of the Bhagavad Gita.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-6">
                {MAIN_EVENT_FEATURES.slice(0, 9).map((f) => (
                  <div key={f} className="flex items-center gap-2 text-xs text-white/50">
                    <span className="w-1 h-1 rounded-full bg-gold-400/60 flex-shrink-0" aria-hidden="true" />{f}
                  </div>
                ))}
              </div>
              <Link href="/programme" className="btn-primary text-xs py-2.5 px-6">Explore Full Programme</Link>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <section className="py-16 text-center" style={{ background: "#020810" }}>
        <div className="section-container">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/patrons" className="btn-primary text-sm">Become a Patron</Link>
            <Link href="/participate" className="btn-secondary text-sm">Join the Journey</Link>
          </div>
        </div>
      </section>
      <DisclaimerSection />
    </>
  );
}
