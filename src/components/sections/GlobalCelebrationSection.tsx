"use client";

import Link from "next/link";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SubtleMandala } from "@/components/ui/MandalaBackground";

const AUDIENCE_GROUPS = [
  "Spiritual leaders and institutions","Peethams and Mathas","Bhagavad Gita scholars",
  "International Krishna and Hindu organisations","Global Indian communities",
  "Youth and educational institutions","Philanthropists and patrons",
  "Business and corporate leaders","Cultural organisations","International representatives",
  "Artists and performers","Media organisations","Digital communities","Volunteers and devotees",
];

export function GlobalCelebrationSection() {
  return (
    <SectionWrapper background="navy" id="about-overview">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none" aria-hidden="true">
        <SubtleMandala size={500} opacity={1} />
      </div>
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-5">A Global Celebration</p>
            <h2 className="section-heading text-white mb-6 leading-tight">
              The Timeless Wisdom of the{" "}
              <span style={{ background:"linear-gradient(135deg,#c8962c,#fbbf24)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                Bhagavad Gita
              </span>
            </h2>
            <div className="gold-divider-left mb-8" />
            <p className="text-white/65 text-base leading-relaxed mb-6">
              Bhagavadgita Vishwa Mahotsav – 2027 is envisioned as a landmark global spiritual and
              cultural initiative bringing together nations, languages, spiritual traditions, devotees,
              scholars, youth, institutions, philanthropists, patrons and global communities on one platform.
            </p>
            <p className="text-white/65 text-base leading-relaxed mb-10">
              For thousands of years, the Bhagavad Gita has guided humanity through questions of duty,
              purpose, courage, leadership, devotion, discipline, wisdom and self-realization. Its teachings
              transcend geography, nationality, language and generation.
            </p>
            <Link href="/vision" className="btn-primary text-sm">Explore the Vision</Link>
          </div>
          <div>
            <p className="text-white/40 text-xs uppercase tracking-widest mb-6">Bringing Together</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {AUDIENCE_GROUPS.map((group) => (
                <div
                  key={group}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:border-gold-500/20"
                  style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background:"#c8962c" }} aria-hidden="true" />
                  <span className="text-white/60 text-sm leading-snug">{group}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl p-5 text-center" style={{ background:"linear-gradient(135deg,rgba(200,150,44,0.08),rgba(13,27,75,0.4))", border:"1px solid rgba(200,150,44,0.15)" }}>
              <p className="text-gold-400 text-xs uppercase tracking-widest font-semibold mb-2">More Than a One-Day Event</p>
              <p className="text-white/60 text-sm">The Mahotsav is envisioned as a global spiritual movement.</p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
