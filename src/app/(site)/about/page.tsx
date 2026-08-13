import type { Metadata } from "next";
import Link from "next/link";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { SubtleMandala } from "@/components/ui/MandalaBackground";
import { DisclaimerSection } from "@/components/sections/DisclaimerSection";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { FAQ_ITEMS } from "@/content/faq";
import { EVENT_CONFIG } from "@/content/config";

export const metadata: Metadata = {
  title: "About | Bhagavadgita Vishwa Mahotsav 2027",
  description:
    "About Bhagavadgita Vishwa Mahotsav 2027 — the vision, the global movement, and Propel Forge.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg,#020810 0%,#050c24 60%,#0d1b4b 100%)" }}>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none" aria-hidden="true">
          <SubtleMandala size={500} opacity={1} />
        </div>
        <div className="section-container text-center">
          <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-5">About</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif" }}>Bhagavadgita Vishwa</h1>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif", background: "linear-gradient(135deg,#c8962c,#fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Mahotsav – 2027
          </h1>
          <div className="gold-divider mb-8" />
          <p className="text-white/60 text-base max-w-2xl mx-auto leading-relaxed">{EVENT_CONFIG.disclaimer.main}</p>
        </div>
      </section>

      {/* Initiative overview */}
      <SectionWrapper background="navy">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading eyebrow="The Initiative" title="One Global Spiritual Movement" centered={false} />
              <p className="text-white/65 text-base leading-relaxed mb-6">
                Bhagavadgita Vishwa Mahotsav – 2027 is envisioned as a landmark global spiritual and cultural
                initiative bringing together nations, languages, spiritual traditions, devotees, scholars, youth,
                institutions, philanthropists, patrons and global communities on one platform.
              </p>
              <p className="text-white/65 text-base leading-relaxed mb-8">
                The Mahotsav is envisioned as a global spiritual movement — more than a one-day event, it seeks to
                create an impact that continues far beyond 06 February 2027.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/vision" className="btn-primary text-sm">Explore the Vision</Link>
                <Link href="/patrons" className="btn-secondary text-sm">Become a Patron</Link>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label:"Initiative", value:EVENT_CONFIG.fullName },
                { label:"Tagline", value:EVENT_CONFIG.tagline },
                { label:"Global Concept", value:EVENT_CONFIG.globalConcept },
                { label:"Global Curtain Raiser", value:EVENT_CONFIG.curtainRaiser.displayDate },
                { label:"Main Global Event", value:EVENT_CONFIG.mainEvent.displayDate },
                { label:"Location", value:EVENT_CONFIG.mainEvent.location },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 rounded-xl px-5 py-4"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <span className="text-white/35 text-xs uppercase tracking-widest font-medium w-40 flex-shrink-0 pt-0.5">{item.label}</span>
                  <span className="text-white/80 text-sm font-medium" style={{ fontFamily: "'Playfair Display',serif" }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Propel Forge */}
      <SectionWrapper background="dark">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-white/30 text-xs uppercase tracking-widest mb-4">Event Ideation & Execution</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display',serif" }}>Propel Forge</h2>
            <p className="text-gold-400 text-lg italic mb-6" style={{ fontFamily: "'Playfair Display',serif" }}>{EVENT_CONFIG.organiser.tagline}</p>
            <div className="gold-divider mb-8" />
            <p className="text-white/40 text-sm font-semibold uppercase tracking-widest mb-6">{EVENT_CONFIG.organiser.motto}</p>
            <div className="rounded-2xl p-8" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <p className="text-white/65 text-base leading-relaxed">{EVENT_CONFIG.organiser.description}</p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* FAQ */}
      <SectionWrapper background="gradient" id="faq">
        <div className="section-container">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked" titleGold="Questions" />
          <div className="max-w-3xl mx-auto">
            <FAQAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </SectionWrapper>

      {/* Disclaimer */}
      <SectionWrapper background="dark">
        <div className="section-container">
          <SectionHeading eyebrow="Important Disclaimer" title="Please Read" />
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              EVENT_CONFIG.disclaimer.main,
              EVENT_CONFIG.disclaimer.participation,
              EVENT_CONFIG.disclaimer.dignitaries,
              EVENT_CONFIG.disclaimer.countries,
              EVENT_CONFIG.disclaimer.financial,
            ].map((text, i) => (
              <div key={i} className="flex items-start gap-4 rounded-xl px-5 py-4"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold"
                  style={{ background: "rgba(200,150,44,0.1)", border: "1px solid rgba(200,150,44,0.2)", color: "#c8962c" }}>
                  {i + 1}
                </span>
                <p className="text-white/40 text-xs leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
      <DisclaimerSection />
    </>
  );
}
