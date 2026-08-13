"use client";

import Link from "next/link";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { CURTAIN_RAISER_PARTICIPANTS } from "@/content/programme";
import { EVENT_CONFIG } from "@/content/config";

export function GlobalJourneySection() {
  return (
    <SectionWrapper background="dark" id="global-journey">
      <div className="section-container">
        <SectionHeading
          eyebrow="The Global Journey"
          title="From Curtain Raiser"
          titleGold="to Grand Mahotsav"
          subtitle="The journey unfolds in two landmark moments — a global curtain raiser that announces the vision to the world, and the grand culmination in Hyderabad."
        />
        <div className="max-w-4xl mx-auto">
          {/* Stage 1 */}
          <div className="rounded-3xl p-6 md:p-10"
            style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)" }}>
            <div className="flex items-center gap-3 mb-4">
              <span className="rounded-full px-3 py-1 text-xs uppercase tracking-widest font-semibold"
                style={{ background:"rgba(200,150,44,0.1)", color:"#fbbf24", border:"1px solid rgba(200,150,44,0.2)" }}>Step 1</span>
              <span className="text-white/40 text-xs">{EVENT_CONFIG.curtainRaiser.displayDate}</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily:"'Playfair Display',serif" }}>
              {EVENT_CONFIG.curtainRaiser.label}
            </h3>
            <p className="text-white/55 text-sm leading-relaxed mb-6">
              The Global Curtain Raiser will mark the formal international beginning of the journey towards
              Bhagavadgita Vishwa Mahotsav – 2027. It will introduce the global vision of 18 Countries •
              18 Languages • 18 Chapters and unveil the journey towards the Grand Mahotsav in Hyderabad.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {CURTAIN_RAISER_PARTICIPANTS.map((p) => (
                <div key={p} className="flex items-center gap-2 text-xs text-white/45">
                  <span className="w-1 h-1 rounded-full bg-gold-500/50 flex-shrink-0" aria-hidden="true" />{p}
                </div>
              ))}
            </div>
          </div>

          {/* Arrow */}
          <div className="flex justify-center my-6" aria-hidden="true">
            <div className="flex flex-col items-center gap-1">
              <div className="w-px h-10" style={{ background:"linear-gradient(180deg,rgba(200,150,44,0.3),rgba(200,150,44,0.8))" }} />
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                <path d="M6 8L0 0h12L6 8z" fill="#c8962c" fillOpacity="0.7" />
              </svg>
            </div>
          </div>

          {/* Stage 2 */}
          <div className="rounded-3xl p-6 md:p-10"
            style={{ background:"linear-gradient(135deg,rgba(200,150,44,0.1),rgba(13,27,75,0.8))", border:"1px solid rgba(200,150,44,0.25)" }}>
            <div className="flex items-center gap-3 mb-4">
              <span className="rounded-full px-3 py-1 text-xs uppercase tracking-widest font-semibold"
                style={{ background:"rgba(200,150,44,0.2)", color:"#fbbf24", border:"1px solid rgba(200,150,44,0.35)" }}>Step 2</span>
              <span className="text-gold-400/60 text-xs">{EVENT_CONFIG.mainEvent.displayDate}</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1" style={{ fontFamily:"'Playfair Display',serif" }}>
              {EVENT_CONFIG.mainEvent.label}
            </h3>
            <p className="text-gold-400/70 text-sm mb-4">{EVENT_CONFIG.mainEvent.locationShort}</p>
            <p className="text-white/55 text-sm leading-relaxed mb-6">
              The culmination of the global journey. A magnificent spiritual and cultural congregation
              bringing together India and the world through the eternal wisdom of the Bhagavad Gita.
            </p>
            <Link href="/programme" className="btn-primary text-xs py-2.5 px-6">Explore Full Programme</Link>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
