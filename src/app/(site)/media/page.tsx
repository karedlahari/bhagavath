import type { Metadata } from "next";
import Link from "next/link";
import { SectionWrapper, SectionHeading, DisclaimerBadge } from "@/components/ui/SectionWrapper";
import { DisclaimerSection } from "@/components/sections/DisclaimerSection";
import { MEDIA_CHANNELS } from "@/content/vision";

export const metadata: Metadata = {
  title: "Media & Global Outreach | Bhagavadgita Vishwa Mahotsav 2027",
  description: "Media and global outreach strategy for Bhagavadgita Vishwa Mahotsav 2027.",
};

const MEDIA_CATEGORIES = [
  { heading:"Broadcast & Print", items:["Television","Print","Broadcast Partner"] },
  { heading:"Digital & Social", items:["Digital media","Social media","Podcasts","Short-form video","Live and recorded digital content"] },
  { heading:"Community Media", items:["Spiritual media","International community media","International stories","Country stories"] },
  { heading:"Storytelling", items:["Interviews","Influencer participation","Patron stories","Spiritual messages","Behind-the-scenes content","Curtain-raiser coverage"] },
];

export default function MediaPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "linear-gradient(180deg,#020810 0%,#050c24 60%,#0d1b4b 100%)" }}>
        <div className="section-container text-center">
          <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-5">Media & Global Outreach</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif" }}>Taking the Message</h1>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight"
            style={{ fontFamily: "'Playfair Display',serif", background: "linear-gradient(135deg,#c8962c,#fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            to the World
          </h1>
          <div className="gold-divider mb-8" />
          <DisclaimerBadge text="Media partnerships are being established. Official audience and reach projections will be announced following confirmation of media and broadcast partnerships." />
        </div>
      </section>

      <SectionWrapper background="navy">
        <div className="section-container">
          <SectionHeading eyebrow="Communication Strategy" title="Multi-Channel" titleGold="Global Outreach"
            subtitle="The communication strategy for Bhagavadgita Vishwa Mahotsav is proposed to span across multiple platforms and media channels." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MEDIA_CATEGORIES.map((cat) => (
              <div key={cat.heading} className="rounded-2xl p-6"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <h3 className="text-gold-400 text-xs uppercase tracking-widest font-semibold mb-4">{cat.heading}</h3>
                <ul className="space-y-2.5">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-white/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-500/50 flex-shrink-0" aria-hidden="true" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Gallery placeholder */}
      <SectionWrapper background="dark">
        <div className="section-container">
          <SectionHeading eyebrow="Gallery" title="Media Gallery"
            subtitle="Media assets, photographs, recordings and coverage will be published here as they become available." />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({length: 8}).map((_,i) => (
              <div key={i} className="aspect-video rounded-2xl flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px dashed rgba(255,255,255,0.1)" }} aria-label="Media placeholder">
                <div className="text-center">
                  <svg className="w-8 h-8 mx-auto mb-2 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-white/20 text-xs">Coming Soon</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper background="gradient">
        <div className="section-container text-center">
          <SectionHeading eyebrow="Media Partnership" title="Partner as a" titleGold="Media Organisation"
            subtitle="Television, print, digital, podcast and broadcast media partners are invited to explore association." />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/partners" className="btn-primary text-sm">Media Partnership Enquiry</Link>
            <Link href="/contact" className="btn-secondary text-sm">Contact the Media Team</Link>
          </div>
        </div>
      </SectionWrapper>
      <DisclaimerSection />
    </>
  );
}
