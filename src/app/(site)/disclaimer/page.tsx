import type { Metadata } from "next";
import { EVENT_CONFIG } from "@/content/config";

export const metadata: Metadata = { title: "Disclaimer | Bhagavadgita Vishwa Mahotsav 2027" };

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen pt-32 pb-20"
      style={{ background: "linear-gradient(180deg,#020810,#0d1b4b)" }}>
      <div className="section-container max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-8"
          style={{ fontFamily: "'Playfair Display',serif" }}>
          Important Disclaimer
        </h1>
        <div className="space-y-6 text-white/60 text-sm leading-relaxed">
          {[
            EVENT_CONFIG.disclaimer.main,
            EVENT_CONFIG.disclaimer.participation,
            EVENT_CONFIG.disclaimer.dignitaries,
            EVENT_CONFIG.disclaimer.countries,
            EVENT_CONFIG.disclaimer.financial,
          ].map((t, i) => <p key={i}>{t}</p>)}
        </div>
      </div>
    </div>
  );
}
