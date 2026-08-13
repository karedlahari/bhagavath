import type { Metadata } from "next";
import Link from "next/link";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { SubtleMandala } from "@/components/ui/MandalaBackground";
import { DisclaimerSection } from "@/components/sections/DisclaimerSection";
import {
  VISION_AUDIENCES, JOURNEY_STAGES, ENDURING_VALUES, SPIRITUAL_INSTITUTIONS,
} from "@/content/vision";

export const metadata: Metadata = {
  title: "The Vision | Bhagavadgita Vishwa Mahotsav 2027",
  description:
    "Taking the Wisdom of the Bhagavad Gita to the World — the vision behind Bhagavadgita Vishwa Mahotsav 2027.",
};

export default function VisionPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg,#020810 0%,#050c24 60%,#0d1b4b 100%)" }}
      >
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none" aria-hidden="true">
          <SubtleMandala size={500} opacity={1} />
        </div>
        <div className="section-container text-center">
          <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-5">The Vision</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif" }}>
            Taking the Wisdom of the
          </h1>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif", background: "linear-gradient(135deg,#c8962c,#fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Bhagavad Gita to the World
          </h1>
          <div className="gold-divider mb-8" />
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            For thousands of years, the Bhagavad Gita has guided humanity through questions of duty,
            purpose, courage, leadership, devotion, discipline, wisdom and self-realization. Its teachings
            transcend geography, nationality, language and generation.
          </p>
        </div>
      </section>

      {/* Platform vision */}
      <SectionWrapper background="navy">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-white/70 text-base md:text-lg leading-relaxed">
              Bhagavadgita Vishwa Mahotsav – 2027 is envisioned to create an international platform that
              brings this timeless wisdom closer to people across the world.
            </p>
          </div>
          <SectionHeading
            eyebrow="Bringing Together"
            title="One Platform for the World"
            subtitle="The Mahotsav seeks to unite voices, traditions, communities and leaders from every corner of the globe."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {VISION_AUDIENCES.map((a) => (
              <div key={a.label} className="flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-200 hover:border-gold-500/20"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <span className="text-2xl flex-shrink-0" aria-hidden="true">{a.icon}</span>
                <span className="text-white/70 text-sm">{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Journey stages */}
      <SectionWrapper background="dark">
        <div className="section-container">
          <SectionHeading
            eyebrow="One Journey"
            title="Recitation to Realization"
            subtitle="The Bhagavad Gita is not meant only to be recited. It is meant to be understood, contemplated, experienced and ultimately — lived."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {JOURNEY_STAGES.map((stage, i) => (
              <div key={stage.id} className="rounded-2xl p-6"
                style={{ background: `rgba(200,${130 - i * 10},44,0.08)`, border: `1px solid rgba(200,${130 - i * 10},44,0.2)` }}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `rgba(200,${130 - i * 10},44,0.15)`, border: `1px solid rgba(200,${130 - i * 10},44,0.3)` }}>
                    <span className="text-base font-bold" style={{ fontFamily: "'Playfair Display',serif", color: "#c8962c" }}>{stage.step}</span>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-1" style={{ fontFamily: "'Playfair Display',serif" }}>{stage.title}</h3>
                    <p className="text-gold-400/60 text-xs uppercase tracking-wider mb-2">{stage.subtitle}</p>
                    <p className="text-white/60 text-sm leading-relaxed">{stage.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Enduring values */}
      <SectionWrapper background="gradient">
        <div className="section-container text-center">
          <SectionHeading eyebrow="Enduring Values" title="The Wisdom That Guides" />
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto mb-12">
            {ENDURING_VALUES.map((v) => (
              <span key={v} className="rounded-full px-6 py-3 text-sm font-medium"
                style={{ fontFamily: "'Playfair Display',serif", background: "rgba(200,150,44,0.08)", border: "1px solid rgba(200,150,44,0.2)", color: "rgba(255,255,255,0.75)" }}>
                {v}
              </span>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Spiritual outreach */}
      <SectionWrapper background="navy">
        <div className="section-container">
          <SectionHeading
            eyebrow="Spiritual & Institutional Outreach"
            title="Seeking Blessings &"
            titleGold="Association"
            subtitle="Bhagavadgita Vishwa Mahotsav seeks blessings, participation and association from respected spiritual traditions and institutions across India and internationally."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-6">
            {SPIRITUAL_INSTITUTIONS.map((inst) => (
              <div key={inst} className="rounded-xl px-4 py-3 text-center text-sm text-white/55 transition-all hover:border-gold-500/20"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                {inst}
              </div>
            ))}
          </div>
          <p className="text-center text-white/30 text-xs italic">
            Associations will be publicly displayed only following formal confirmation.
          </p>
        </div>
      </SectionWrapper>

      <section className="py-16 text-center" style={{ background: "#020810" }}>
        <div className="section-container">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/patrons" className="btn-primary text-sm">Become a Patron</Link>
            <Link href="/participate" className="btn-secondary text-sm">Join the Movement</Link>
          </div>
        </div>
      </section>
      <DisclaimerSection />
    </>
  );
}
