import type { Metadata } from "next";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { DisclaimerSection } from "@/components/sections/DisclaimerSection";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { PARTNER_CATEGORIES, PARTNERSHIP_VALUES, CSR_INITIATIVES } from "@/content/partners";

export const metadata: Metadata = {
  title: "Partners & CSR | Bhagavadgita Vishwa Mahotsav 2027",
  description: "Corporate partnerships and CSR — Purpose • Visibility • Legacy • Global Association.",
};

export default function PartnersPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg,#020810 0%,#050c24 60%,#0d1b4b 100%)" }}>
        <div className="section-container text-center">
          <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-5">Corporate Partnerships</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif" }}>Purpose • Visibility</h1>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif", background: "linear-gradient(135deg,#c8962c,#fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Legacy • Global Association
          </h1>
          <div className="gold-divider mb-8" />
          <p className="text-white/60 text-base max-w-2xl mx-auto leading-relaxed">
            Bhagavadgita Vishwa Mahotsav welcomes organisations wishing to associate with values of knowledge,
            heritage, leadership, culture, youth, ethics, community, wellness, sustainability, spiritual
            wellbeing and global harmony.
          </p>
        </div>
      </section>

      <SectionWrapper background="navy">
        <div className="section-container">
          <SectionHeading eyebrow="Values" title="Associate with Enduring" titleGold="Values" />
          <div className="flex flex-wrap justify-center gap-3">
            {PARTNERSHIP_VALUES.map((v) => (
              <span key={v} className="rounded-full px-5 py-2.5 text-sm font-medium"
                style={{ fontFamily: "'Playfair Display',serif", background: "rgba(200,150,44,0.08)", border: "1px solid rgba(200,150,44,0.2)", color: "rgba(255,255,255,0.7)" }}>
                {v}
              </span>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper background="dark" id="partnership-types">
        <div className="section-container">
          <SectionHeading eyebrow="Partnership Opportunities" title="Partner" titleGold="Categories"
            subtitle="Custom partnership opportunities may also be developed depending on organisational objectives." />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-10">
            {PARTNER_CATEGORIES.map((cat, i) => (
              <div key={cat.value} className="rounded-xl px-4 py-4 text-center transition-all hover:-translate-y-0.5 hover:border-gold-500/25"
                style={{
                  background: i < 3 ? "linear-gradient(135deg,rgba(200,150,44,0.1),rgba(13,27,75,0.7))" : "rgba(255,255,255,0.03)",
                  border: i < 3 ? "1px solid rgba(200,150,44,0.25)" : "1px solid rgba(255,255,255,0.06)",
                }}>
                <p className="text-white/30 text-[10px] font-mono mb-1">{String(cat.tier).padStart(2,"0")}</p>
                <p className="text-sm font-medium"
                  style={{ color: i < 3 ? "#fbbf24" : "rgba(255,255,255,0.7)", fontFamily: "'Playfair Display',serif" }}>
                  {cat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper background="gradient" id="csr">
        <div className="section-container">
          <SectionHeading eyebrow="CSR & Social Impact" title="Beyond the Event —" titleGold="Long-Term Impact"
            subtitle="The larger vision extends beyond the main event. Potential long-term social initiatives:" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {CSR_INITIATIVES.map((item) => (
              <div key={item.id} className="rounded-2xl p-6"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <h3 className="text-white font-semibold text-base mb-2" style={{ fontFamily: "'Playfair Display',serif" }}>{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-white/30 text-xs italic max-w-xl mx-auto">
            CSR participation will be structured only where projects qualify under applicable laws and regulations.
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper background="navy" id="partner-form">
        <div className="section-container">
          <div className="max-w-2xl mx-auto">
            <SectionHeading eyebrow="Partnership Enquiry" title="Partner" titleGold="With Us"
              subtitle="Complete the form and our team will reach out with a tailored partnership deck." />
            <div className="rounded-3xl p-6 md:p-10"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <PartnerForm />
            </div>
          </div>
        </div>
      </SectionWrapper>
      <DisclaimerSection />
    </>
  );
}
