"use client";

import { useState } from "react";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { GRAND_EXPERIENCE_ITEMS, MAIN_EVENT_FEATURES } from "@/content/programme";
import { X } from "lucide-react";

export function GrandExperienceSection() {
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const active = GRAND_EXPERIENCE_ITEMS.find((i) => i.id === activeCard);

  return (
    <SectionWrapper background="gradient" id="grand-experience">
      <div className="section-container">
        <SectionHeading
          eyebrow="The Grand Experience"
          title="What to Expect at the"
          titleGold="Mahotsav"
          subtitle="An extraordinary gathering fusing sacred recitation, spiritual discourse, classical arts and global participation into one unified experience."
        />

        {/* Feature pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {MAIN_EVENT_FEATURES.map((f) => (
            <span key={f} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-white/60"
              style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.07)" }}>
              <span className="w-1 h-1 rounded-full bg-gold-400/60" aria-hidden="true" />{f}
            </span>
          ))}
        </div>

        {/* Expandable cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {GRAND_EXPERIENCE_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveCard(activeCard === item.id ? null : item.id)}
              className="premium-card text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              aria-expanded={activeCard === item.id}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{ background:"rgba(200,150,44,0.12)", border:"1px solid rgba(200,150,44,0.2)" }}>
                <svg className="w-5 h-5" fill="none" stroke="#c8962c" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-white font-semibold text-sm mb-2 leading-snug" style={{ fontFamily:"'Playfair Display',serif" }}>{item.title}</h3>
              <div className={`overflow-hidden transition-all duration-300 ${activeCard===item.id?"max-h-40 opacity-100":"max-h-0 opacity-0"}`}>
                <p className="text-white/50 text-xs leading-relaxed mt-2">{item.description}</p>
              </div>
              <p className="text-gold-400/50 text-xs mt-2 group-hover:text-gold-400/80 transition-colors" aria-hidden="true">
                {activeCard===item.id?"▲ Less":"▼ More"}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile modal */}
      {active && (
        <div className="fixed inset-0 z-50 flex items-end sm:hidden" onClick={() => setActiveCard(null)}
          role="dialog" aria-modal="true" aria-label={active.title}>
          <div className="w-full rounded-t-3xl p-6 pb-10"
            style={{ background:"#0d1b4b", border:"1px solid rgba(200,150,44,0.2)" }}
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-white text-lg font-bold" style={{ fontFamily:"'Playfair Display',serif" }}>{active.title}</h3>
              <button onClick={() => setActiveCard(null)} className="text-white/40 hover:text-white p-1" aria-label="Close"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">{active.description}</p>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
