"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";

const CHAPTERS = [
  {n:1,name:"Arjuna Vishada Yoga"},{n:2,name:"Sankhya Yoga"},{n:3,name:"Karma Yoga"},
  {n:4,name:"Jnana Karma Sanyasa Yoga"},{n:5,name:"Karma Sanyasa Yoga"},{n:6,name:"Dhyana Yoga"},
  {n:7,name:"Jnana Vijnana Yoga"},{n:8,name:"Akshara Brahma Yoga"},{n:9,name:"Raja Vidya Yoga"},
  {n:10,name:"Vibhuti Yoga"},{n:11,name:"Vishwaroopa Darshana Yoga"},{n:12,name:"Bhakti Yoga"},
  {n:13,name:"Kshetra Kshetrajna Vibhaga Yoga"},{n:14,name:"Gunatraya Vibhaga Yoga"},
  {n:15,name:"Purushottama Yoga"},{n:16,name:"Daivasura Sampad Vibhaga Yoga"},
  {n:17,name:"Shraddhatraya Vibhaga Yoga"},{n:18,name:"Moksha Sanyasa Yoga"},
];

export function GlobalConceptSection() {
  return (
    <SectionWrapper background="dark" id="global-concept">
      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none" aria-hidden="true"
        style={{ background:"linear-gradient(90deg,transparent,rgba(200,150,44,0.3),transparent)" }} />
      <div className="section-container">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-5">The Global Concept</p>
          <h2 className="section-heading text-white mb-4">18 Countries &bull; 18 Languages &bull; 18 Chapters</h2>
          <div className="gold-divider mb-8" />
          <p className="text-white/60 text-base max-w-2xl mx-auto leading-relaxed">
            The Bhagavad Gita contains 18 chapters, each exploring a profound dimension of human life,
            consciousness, action, wisdom and devotion. Bhagavadgita Vishwa Mahotsav creates a symbolic global connection.
          </p>
        </div>

        {/* Flow */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0 mb-16">
          {[
            {number:"18",label:"Chapters",desc:"Of the Bhagavad Gita"},
            {number:"18",label:"Countries",desc:"Across the globe"},
            {number:"18",label:"Languages",desc:"One universal wisdom"},
          ].map((item, i) => (
            <div key={item.label} className="flex flex-col md:flex-row items-center">
              <div className="rounded-2xl px-8 py-6 text-center min-w-[160px]"
                style={{ background:"linear-gradient(135deg,rgba(200,150,44,0.12),rgba(13,27,75,0.8))", border:"1px solid rgba(200,150,44,0.25)" }}>
                <p className="text-5xl font-bold mb-1"
                  style={{ fontFamily:"'Playfair Display',serif", background:"linear-gradient(135deg,#c8962c,#fbbf24)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                  {item.number}
                </p>
                <p className="text-white font-semibold text-base uppercase tracking-wider">{item.label}</p>
                <p className="text-white/40 text-xs mt-1">{item.desc}</p>
              </div>
              {i < 2 && (
                <div className="hidden md:flex items-center justify-center w-16" aria-hidden="true">
                  <svg width="40" height="12" viewBox="0 0 40 12" fill="none">
                    <line x1="0" y1="6" x2="32" y2="6" stroke="#c8962c" strokeWidth="1" strokeOpacity="0.5" />
                    <polygon points="32,2 40,6 32,10" fill="#c8962c" fillOpacity="0.5" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* One Universal Wisdom callout */}
        <div className="text-center rounded-3xl px-8 py-10 mb-16 max-w-2xl mx-auto"
          style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)" }}>
          <p className="text-white/40 text-xs uppercase tracking-widest mb-3">The Outcome</p>
          <p className="text-3xl md:text-4xl font-bold text-white mb-6" style={{ fontFamily:"'Playfair Display',serif" }}>One Universal Wisdom</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/50 mb-4">
            <span>Different countries.</span><span>Different languages.</span><span>Different cultures.</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {["One Gita.","One Message.","One Humanity."].map((t) => (
              <span key={t} className="text-lg font-semibold" style={{ fontFamily:"'Playfair Display',serif", color:"#fbbf24" }}>{t}</span>
            ))}
          </div>
        </div>

        {/* 18 Chapters grid */}
        <div>
          <p className="text-center text-white/40 text-xs uppercase tracking-widest mb-8">The 18 Chapters of the Bhagavad Gita</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {CHAPTERS.map((ch) => (
              <div key={ch.n} className="rounded-xl p-3 text-center transition-all duration-200 hover:border-gold-500/20"
                style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.04)" }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 text-xs font-bold"
                  style={{ background:"rgba(200,150,44,0.12)", border:"1px solid rgba(200,150,44,0.2)", color:"#c8962c", fontFamily:"'Playfair Display',serif" }}>
                  {ch.n}
                </div>
                <p className="text-white/60 text-[10px] leading-snug line-clamp-2">{ch.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
