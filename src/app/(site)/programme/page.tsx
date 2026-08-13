import type { Metadata } from "next";
import Link from "next/link";
import { SectionWrapper, SectionHeading, DisclaimerBadge } from "@/components/ui/SectionWrapper";
import { DisclaimerSection } from "@/components/sections/DisclaimerSection";
import { GRAND_EXPERIENCE_ITEMS, MAIN_EVENT_FEATURES, CURTAIN_RAISER_PARTICIPANTS } from "@/content/programme";
import { EVENT_CONFIG } from "@/content/config";

export const metadata: Metadata = {
  title: "Programme | Bhagavadgita Vishwa Mahotsav 2027",
  description:
    "Programme overview — Global Curtain Raiser 20 December 2026 and Main Global Event 06 February 2027, Hyderabad.",
};

export default function ProgrammePage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg,#020810 0%,#050c24 60%,#0d1b4b 100%)" }}>
        <div className="section-container text-center">
          <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-5">Programme</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif" }}>A Grand Spiritual &amp;</h1>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif", background: "linear-gradient(135deg,#c8962c,#fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Cultural Congregation
          </h1>
          <div className="gold-divider mb-8" />
          <DisclaimerBadge text="Exact timings and final schedules will be announced. All programme elements are proposed and subject to confirmation." />
        </div>
      </section>

      {/* Curtain Raiser */}
      <SectionWrapper background="navy">
        <div className="section-container">
          <SectionHeading eyebrow="20 December 2026" title="Global Curtain" titleGold="Raiser"
            subtitle="The Global Curtain Raiser will mark the formal international beginning of the journey towards Bhagavadgita Vishwa Mahotsav – 2027." />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-w-3xl mx-auto mb-6">
            {CURTAIN_RAISER_PARTICIPANTS.map((p) => (
              <div key={p} className="flex items-center gap-2 text-sm text-white/55 rounded-xl px-4 py-3"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500/60 flex-shrink-0" aria-hidden="true" />{p}
              </div>
            ))}
          </div>
          <div className="text-center">
            <DisclaimerBadge text="Proposed — Full details to be announced" />
          </div>
        </div>
      </SectionWrapper>

      {/* Main Event */}
      <SectionWrapper background="dark">
        <div className="section-container">
          <SectionHeading
            eyebrow={`${EVENT_CONFIG.mainEvent.displayDate} | ${EVENT_CONFIG.mainEvent.locationShort}`}
            title="Bhagavadgita Vishwa"
            titleGold="Mahotsav — Main Event"
            subtitle="The culmination of the global journey. A magnificent spiritual and cultural congregation bringing together India and the world through the eternal wisdom of the Bhagavad Gita."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-12">
            {MAIN_EVENT_FEATURES.map((f) => (
              <div key={f} className="flex items-center gap-3 text-sm text-white/60 rounded-xl px-4 py-3"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500/60 flex-shrink-0" aria-hidden="true" />{f}
              </div>
            ))}
          </div>
          <SectionHeading eyebrow="The Grand Experience" title="Programme" titleGold="Highlights" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GRAND_EXPERIENCE_ITEMS.map((item) => (
              <div key={item.id} className="rounded-2xl p-6"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <h4 className="text-white font-semibold text-base mb-2" style={{ fontFamily: "'Playfair Display',serif" }}>{item.title}</h4>
                <p className="text-white/45 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Youth & Digital */}
      <SectionWrapper background="gradient">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { label:"Youth", title:"Youth Gita Initiative", desc:"A special platform to inspire young people through the Gita's teachings on leadership, courage, discipline, responsibility, Dharma, emotional balance, purpose and service.", cta:"Learn More", href:"/participate#youth" },
              { label:"Digital", title:"Global Digital Participation", desc:"Bhagavadgita Vishwa Mahotsav seeks to enable participation beyond the physical venue. Official digital participation details and registrations will be announced.", cta:"Register Interest", href:"/participate#digital" },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl p-8"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <p className="text-gold-400 text-xs uppercase tracking-widest mb-3">{item.label}</p>
                <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display',serif" }}>{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6">{item.desc}</p>
                <Link href={item.href} className="btn-secondary text-xs py-2 px-5">{item.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <section className="py-16 text-center" style={{ background: "#020810" }}>
        <div className="section-container">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/patrons" className="btn-primary text-sm">Become a Patron</Link>
            <Link href="/participate" className="btn-secondary text-sm">Participate</Link>
          </div>
        </div>
      </section>
      <DisclaimerSection />
    </>
  );
}
