import { EVENT_CONFIG } from "@/content/config";

export function DisclaimerSection() {
  return (
    <section
      className="py-10 border-t border-white/5"
      style={{ background: "#020810" }}
      aria-label="Important disclaimer"
    >
      <div className="section-container">
        <div
          className="rounded-2xl px-6 py-6 max-w-4xl mx-auto"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <div className="flex items-start gap-4">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{
                background: "rgba(200,150,44,0.1)",
                border: "1px solid rgba(200,150,44,0.2)",
              }}
              aria-hidden="true"
            >
              <svg className="w-4 h-4" fill="none" stroke="#c8962c" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-gold-400/70 text-xs font-semibold uppercase tracking-widest mb-2">
                Important Disclaimer
              </p>
              <p className="text-white/40 text-xs leading-relaxed mb-2">
                {EVENT_CONFIG.disclaimer.main}{" "}
                {EVENT_CONFIG.disclaimer.participation}
              </p>
              <p className="text-white/30 text-xs leading-relaxed">
                {EVENT_CONFIG.disclaimer.financial}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
