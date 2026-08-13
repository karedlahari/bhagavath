import type { Metadata } from "next";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { DisclaimerSection } from "@/components/sections/DisclaimerSection";
import { ContactForm } from "@/components/forms/ContactForm";
import { EVENT_CONFIG } from "@/content/config";

export const metadata: Metadata = {
  title: "Contact | Bhagavadgita Vishwa Mahotsav 2027",
  description:
    "Contact the Bhagavadgita Vishwa Mahotsav 2027 team for patron associations, corporate partnerships, international participation, media partnerships and more.",
};

const TOPICS = [
  { icon:"🤝", label:"Patron Associations" },
  { icon:"🏢", label:"Corporate Partnerships" },
  { icon:"🌍", label:"International Participation" },
  { icon:"🌐", label:"Country Coordination" },
  { icon:"🕉️", label:"Spiritual & Institutional Associations" },
  { icon:"📺", label:"Media Partnerships" },
  { icon:"🙏", label:"Volunteer Participation" },
  { icon:"🎭", label:"Cultural Partnerships" },
  { icon:"✈️", label:"International Delegations" },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg,#020810 0%,#050c24 60%,#0d1b4b 100%)" }}>
        <div className="section-container text-center">
          <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-5">Contact</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif" }}>Join the</h1>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif", background: "linear-gradient(135deg,#c8962c,#fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Global Journey
          </h1>
          <div className="gold-divider mb-8" />
          <div className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm"
            style={{ background: "rgba(200,150,44,0.1)", border: "1px solid rgba(200,150,44,0.2)", color: "#fbbf24" }}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {EVENT_CONFIG.mainEvent.locationShort}
          </div>
        </div>
      </section>

      <SectionWrapper background="navy">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <SectionHeading eyebrow="Get in Touch" title="We're Here to Help" centered={false} />
              <p className="text-white/60 text-sm leading-relaxed mb-8">
                For all enquiries related to Bhagavadgita Vishwa Mahotsav – 2027, please connect with the official team.
              </p>
              <div className="rounded-2xl p-5 mb-6"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <p className="text-gold-400 text-xs uppercase tracking-widest font-semibold mb-2">Location</p>
                <p className="text-white/70 text-sm font-semibold" style={{ fontFamily: "'Playfair Display',serif" }}>
                  Hyderabad • Telangana • India
                </p>
                <p className="text-white/35 text-xs mt-1 italic">Official contact details will be published before website launch.</p>
              </div>
              <p className="text-white/40 text-xs uppercase tracking-widest mb-4">Contact us for</p>
              <div className="space-y-2">
                {TOPICS.map((t) => (
                  <div key={t.label} className="flex items-center gap-3 text-sm text-white/55">
                    <span aria-hidden="true">{t.icon}</span>{t.label}
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-3">
              <div className="rounded-3xl p-6 md:p-10"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <h2 className="text-white font-bold text-xl mb-6" style={{ fontFamily: "'Playfair Display',serif" }}>Send an Enquiry</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
      <DisclaimerSection />
    </>
  );
}
