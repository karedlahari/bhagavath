"use client";

import Link from "next/link";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ENDURING_VALUES } from "@/content/vision";
import { SubtleMandala } from "@/components/ui/MandalaBackground";

const GITA_SPEAKS_TO = [
  {role:"The Student",seeking:"seeking direction"},
  {role:"The Leader",seeking:"facing difficult decisions"},
  {role:"The Entrepreneur",seeking:"facing uncertainty"},
  {role:"The Family",seeking:"searching for balance"},
  {role:"The Youth",seeking:"looking for purpose"},
  {role:"The Seeker",seeking:"searching for truth"},
];

export function GlobalMessageSection() {
  return (
    <SectionWrapper background="dark" id="global-message">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">
        <SubtleMandala size={700} opacity={0.025} />
      </div>
      <div className="section-container text-center">
        <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-8">The Global Message</p>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight" style={{ fontFamily:"'Playfair Display',serif" }}>
          The Bhagavad Gita
        </h2>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-10 leading-tight"
          style={{ fontFamily:"'Playfair Display',serif", background:"linear-gradient(135deg,#c8962c,#fbbf24,#c8962c)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", backgroundSize:"200% auto", animation:"goldShimmer 4s ease-in-out infinite" }}>
          belongs to humanity.
        </h2>
        <div className="gold-divider mb-10" />

        <p className="text-white/40 text-sm uppercase tracking-widest mb-6">Its wisdom speaks to</p>
        <div className="flex flex-wrap justify-center gap-3 mb-16 max-w-3xl mx-auto">
          {GITA_SPEAKS_TO.map((item) => (
            <div key={item.role} className="rounded-xl px-4 py-2.5 text-center"
              style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)" }}>
              <p className="text-white/80 text-sm font-medium" style={{ fontFamily:"'Playfair Display',serif" }}>{item.role}</p>
              <p className="text-white/35 text-xs">{item.seeking}</p>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <p className="text-white/30 text-xs uppercase tracking-widest mb-6">Enduring Values</p>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {ENDURING_VALUES.map((v) => (
              <span key={v} className="rounded-full px-5 py-2 text-sm font-medium transition-all duration-200"
                style={{ background:"rgba(200,150,44,0.06)", border:"1px solid rgba(200,150,44,0.2)", color:"rgba(255,255,255,0.65)", fontFamily:"'Playfair Display',serif" }}>{v}</span>
            ))}
          </div>
        </div>

        <div className="max-w-2xl mx-auto rounded-3xl p-8 md:p-12 mb-12"
          style={{ background:"linear-gradient(135deg,rgba(13,27,75,0.8),rgba(5,12,36,0.9))", border:"1px solid rgba(200,150,44,0.15)" }}>
          <p className="text-white/80 text-xl md:text-2xl leading-relaxed italic mb-4" style={{ fontFamily:"'Playfair Display',serif" }}>
            &ldquo;Ancient wisdom meeting the modern world — one scripture, one universal message, one extraordinary journey.&rdquo;
          </p>
          <div className="w-12 h-px mx-auto bg-gold-500/40" />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/vision" className="btn-primary text-sm">Explore the Vision</Link>
          <Link href="/participate" className="btn-secondary text-sm">Join the Movement</Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
