"use client";

import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { JOURNEY_STAGES } from "@/content/vision";

export function JourneySection() {
  return (
    <SectionWrapper background="navy" id="journey">
      <div className="section-container">
        <SectionHeading
          eyebrow="One Journey"
          title="Recitation"
          titleGold="to Realization"
          subtitle="The Bhagavad Gita is not meant only to be recited. It is meant to be understood, contemplated, experienced and ultimately — it is meant to be lived."
        />

        {/* Desktop horizontal */}
        <div className="hidden lg:block mb-12" aria-label="Journey stages">
          <div className="relative flex items-start gap-0">
            {JOURNEY_STAGES.map((stage, i) => (
              <div key={stage.id} className="flex-1 relative">
                {i < JOURNEY_STAGES.length - 1 && (
                  <div className="absolute top-10 left-1/2 w-full h-px z-0" aria-hidden="true"
                    style={{ background:"linear-gradient(90deg,rgba(200,150,44,0.4),rgba(200,150,44,0.1))" }} />
                )}
                <div className="relative z-10 px-3">
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full flex flex-col items-center justify-center"
                      style={{ background:`rgba(200,${150-i*15},44,0.15)`, border:`2px solid rgba(200,${150-i*15},44,0.35)` }}>
                      <span className="text-[9px] uppercase tracking-widest text-white/40 mb-0.5">Step</span>
                      <span className="text-xl font-bold" style={{ fontFamily:"'Playfair Display',serif", color:"#c8962c" }}>{stage.step}</span>
                    </div>
                  </div>
                  <div className="rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1"
                    style={{ background:`rgba(200,${150-i*15},44,0.07)`, border:`1px solid rgba(200,${150-i*15},44,0.2)` }}>
                    <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily:"'Playfair Display',serif" }}>{stage.title}</h3>
                    <p className="text-gold-400/60 text-xs uppercase tracking-wider mb-3">{stage.subtitle}</p>
                    <p className="text-white/55 text-sm leading-relaxed">{stage.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile vertical */}
        <div className="lg:hidden space-y-4">
          {JOURNEY_STAGES.map((stage, i) => (
            <div key={stage.id} className="relative flex gap-5">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background:`rgba(200,${150-i*15},44,0.15)`, border:`2px solid rgba(200,${150-i*15},44,0.35)` }}>
                  <span className="text-lg font-bold" style={{ fontFamily:"'Playfair Display',serif", color:"#c8962c" }}>{stage.step}</span>
                </div>
                {i < JOURNEY_STAGES.length - 1 && (
                  <div className="w-px flex-1 mt-2 min-h-[24px]" aria-hidden="true"
                    style={{ background:"linear-gradient(180deg,rgba(200,150,44,0.3),rgba(200,150,44,0.05))" }} />
                )}
              </div>
              <div className="flex-1 rounded-2xl p-5 mb-2"
                style={{ background:`rgba(200,${150-i*15},44,0.07)`, border:`1px solid rgba(200,${150-i*15},44,0.2)` }}>
                <h3 className="text-base font-bold text-white mb-1" style={{ fontFamily:"'Playfair Display',serif" }}>{stage.title}</h3>
                <p className="text-gold-400/60 text-xs uppercase tracking-wider mb-2">{stage.subtitle}</p>
                <p className="text-white/55 text-sm leading-relaxed">{stage.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Essence callout */}
        <div className="mt-12 rounded-3xl p-8 text-center max-w-xl mx-auto"
          style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)" }}>
          <p className="text-white/30 text-xs uppercase tracking-widest mb-3">The Essence</p>
          <p className="text-2xl font-bold italic text-white/80" style={{ fontFamily:"'Playfair Display',serif" }}>One Journey –</p>
          <p className="text-2xl font-bold italic" style={{ fontFamily:"'Playfair Display',serif", background:"linear-gradient(135deg,#c8962c,#fbbf24)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
            Recitation to Realization
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
