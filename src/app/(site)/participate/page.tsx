import type { Metadata } from "next";
import Link from "next/link";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { DisclaimerSection } from "@/components/sections/DisclaimerSection";
import { EventRegistrationForm } from "@/components/forms/EventRegistrationForm";
import { DigitalParticipationForm } from "@/components/forms/DigitalParticipationForm";
import { InstitutionalPartnerForm } from "@/components/forms/InstitutionalPartnerForm";
import { InternationalForm } from "@/components/forms/InternationalForm";
import { VolunteerForm } from "@/components/forms/VolunteerForm";
import { YOUTH_VALUES, VOLUNTEER_AREAS, DELEGATION_TYPES } from "@/content/vision";

export const metadata: Metadata = {
  title: "Participate | Bhagavadgita Vishwa Mahotsav 2027",
  description: "There is a place for everyone in this journey — attend, volunteer, represent your country, become a patron or partner.",
};

const OPTIONS = [
  { icon:"🏛️", title:"Attend the Mahotsav", desc:"Join the Grand Global Event in Hyderabad.", cta:"Event Registration", href:"#event" },
  { icon:"💻", title:"Participate Digitally", desc:"Join the global movement from anywhere in the world.", cta:"Digital Registration", href:"#digital-form" },
  { icon:"🌍", title:"Represent Your Country", desc:"International organisations and eligible participants may express interest in country representation.", cta:"Express Interest", href:"#international" },
  { icon:"🤝", title:"Become a Patron", desc:"Become part of the legacy of a global spiritual movement.", cta:"Patron Programme", href:"/patrons" },
  { icon:"🏢", title:"Become a Corporate Partner", desc:"Associate your organisation with an international cultural and spiritual initiative.", cta:"Partnership Enquiry", href:"/partners" },
  { icon:"🕍", title:"Become an Institutional Partner", desc:"Spiritual institutions, educational organisations and cultural bodies are invited to explore collaboration.", cta:"Institutional Registration", href:"#institutional" },
  { icon:"🙏", title:"Volunteer", desc:"Offer your time, expertise and seva.", cta:"Volunteer Registration", href:"#volunteer" },
];

export default function ParticipatePage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg,#020810 0%,#050c24 60%,#0d1b4b 100%)" }}>
        <div className="section-container text-center">
          <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-5">Participate</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif" }}>There Is a Place for</h1>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif", background: "linear-gradient(135deg,#c8962c,#fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Everyone in This Journey
          </h1>
          <div className="gold-divider mb-8" />
        </div>
      </section>

      {/* Options */}
      <SectionWrapper background="navy">
        <div className="section-container">
          <SectionHeading eyebrow="How to Participate" title="Choose Your" titleGold="Path" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {OPTIONS.map((opt) => (
              <div key={opt.title} className="rounded-2xl p-6 flex flex-col transition-all duration-300 hover:-translate-y-1"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <span className="text-3xl mb-4" aria-hidden="true">{opt.icon}</span>
                <h3 className="text-white font-bold text-base mb-2" style={{ fontFamily: "'Playfair Display',serif" }}>{opt.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed flex-1 mb-4">{opt.desc}</p>
                <Link href={opt.href} className="btn-secondary text-xs py-2 px-4 self-start">{opt.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Event Registration */}
      <SectionWrapper background="dark" id="event">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading eyebrow="Event Registration" title="Attend the" titleGold="Mahotsav" centered={false}
                subtitle="Reserve your participation for the Global Curtain Raiser, the Main Global Event, or both." />
              <p className="text-white/40 text-xs uppercase tracking-widest mb-4">Participation options</p>
              <div className="space-y-3 text-sm text-white/55">
                <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gold-500/60 flex-shrink-0" aria-hidden="true" />Global Curtain Raiser</div>
                <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gold-500/60 flex-shrink-0" aria-hidden="true" />Main Global Event</div>
                <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gold-500/60 flex-shrink-0" aria-hidden="true" />Both events</div>
              </div>
            </div>
            <div className="rounded-3xl p-6 md:p-8" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <h3 className="text-white font-bold text-xl mb-6" style={{ fontFamily: "'Playfair Display',serif" }}>Register for the Event</h3>
              <EventRegistrationForm />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* International */}
      <SectionWrapper background="dark" id="international">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading eyebrow="International Delegations" title="Represent Your" titleGold="Country" centered={false}
                subtitle="Selected representatives from participating countries may be invited to Hyderabad to join the global celebration." />
              <p className="text-white/40 text-xs uppercase tracking-widest mb-4">Delegation types</p>
              <div className="grid grid-cols-2 gap-2 mb-6">
                {DELEGATION_TYPES.map((d) => (
                  <div key={d} className="flex items-center gap-2 text-sm text-white/55">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500/60 flex-shrink-0" aria-hidden="true" />{d}
                  </div>
                ))}
              </div>
              <p className="text-white/30 text-xs italic">A dedicated international coordination programme will support confirmed delegations.</p>
            </div>
            <div className="rounded-3xl p-6 md:p-8" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <h3 className="text-white font-bold text-xl mb-6" style={{ fontFamily: "'Playfair Display',serif" }}>Express Interest</h3>
              <InternationalForm />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Youth */}
      <SectionWrapper background="gradient" id="youth">
        <div className="section-container">
          <SectionHeading eyebrow="Youth & Bhagavad Gita" title="Ancient Wisdom." titleGold="Future Leadership."
            subtitle="One of the central missions of the Mahotsav is to connect the next generation with the practical wisdom of the Bhagavad Gita." />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {YOUTH_VALUES.map((val) => (
              <div key={val.title} className="rounded-2xl p-5 text-center"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <h4 className="text-white font-bold text-base mb-2" style={{ fontFamily: "'Playfair Display',serif" }}>{val.title}</h4>
                <p className="text-white/45 text-xs leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Digital */}
      <SectionWrapper background="navy" id="digital-form">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading eyebrow="Digital Participation" title="The World" titleGold="Can Participate" centered={false}
                subtitle="Bhagavadgita Vishwa Mahotsav seeks to enable participation beyond the physical venue." />
              <p className="text-white/30 text-xs italic mb-6">Join from anywhere in the world and contribute through the digital journey.</p>
            </div>
            <div className="rounded-3xl p-6 md:p-8" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <h3 className="text-white font-bold text-xl mb-6" style={{ fontFamily: "'Playfair Display',serif" }}>Digital Participation Registration</h3>
              <DigitalParticipationForm />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Institutional */}
      <SectionWrapper background="navy" id="institutional">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading eyebrow="Institutional Partnership" title="Collaborate with" titleGold="Purpose" centered={false}
                subtitle="Spiritual institutions, schools, cultural groups, and educational organisations are invited to partner in the Mahotsav." />
              <p className="text-white/30 text-xs italic mb-6">Registration is for institutional collaboration and participation opportunities.</p>
            </div>
            <div className="rounded-3xl p-6 md:p-8" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <h3 className="text-white font-bold text-xl mb-6" style={{ fontFamily: "'Playfair Display',serif" }}>Institutional Partner Registration</h3>
              <InstitutionalPartnerForm />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Volunteer */}
      <SectionWrapper background="dark" id="volunteer">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading eyebrow="Volunteer" title="Seva" titleGold="Beyond Borders" centered={false}
                subtitle="Volunteers can become an integral part of Bhagavadgita Vishwa Mahotsav." />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                {VOLUNTEER_AREAS.map((area) => (
                  <div key={area} className="flex items-center gap-2 text-sm text-white/55">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500/50 flex-shrink-0" aria-hidden="true" />{area}
                  </div>
                ))}
              </div>
              <div className="rounded-xl px-5 py-4 text-center"
                style={{ background: "rgba(200,150,44,0.08)", border: "1px solid rgba(200,150,44,0.2)" }}>
                <p className="text-gold-400 text-sm font-semibold tracking-wider">Serve • Participate • Inspire</p>
              </div>
            </div>
            <div className="rounded-3xl p-6 md:p-8" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <h3 className="text-white font-bold text-xl mb-6" style={{ fontFamily: "'Playfair Display',serif" }}>Register as a Volunteer</h3>
              <VolunteerForm />
            </div>
          </div>
        </div>
      </SectionWrapper>
      <DisclaimerSection />
    </>
  );
}
