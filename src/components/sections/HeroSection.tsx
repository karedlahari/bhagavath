"use client";

import Link from "next/link";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { EVENT_CONFIG } from "@/content/config";

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      aria-labelledby="hero-heading"
      style={{
        background:
          "radial-gradient(circle at 50% 20%, rgba(40,70,125,0.16) 0%, transparent 32%), radial-gradient(circle at 50% 55%, rgba(200,150,44,0.045) 0%, transparent 38%), linear-gradient(180deg, #01040b 0%, #030817 45%, #06132d 75%, #02050c 100%)",
      }}
    >
      {/* EXISTING MANDALA — subtle background architecture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.28 }}
        aria-hidden="true"
      >
        
      </div>

      {/* LARGE BACKGROUND OM */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="devanagari"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: "clamp(20rem, 45vw, 40rem)",
            lineHeight: 1,
            color: "rgba(200,150,44,0.028)",
            textShadow: "0 0 100px rgba(200,150,44,0.035)",
          }}
        >
          ॐ
        </span>
      </div>

      {/* ATMOSPHERIC LIGHT */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[420px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(65,95,155,0.07) 0%, rgba(200,150,44,0.02) 38%, transparent 72%)",
          filter: "blur(20px)",
        }}
      />

      {/* TOP GOLD LINE */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-px"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(200,150,44,0.55), transparent)",
        }}
      />

      {/* MAIN CONTENT */}
      <div className="relative z-10 section-container flex flex-col items-center text-center pt-10 pb-20 md:pt-12 md:pb-24">


        {/* DECORATIVE LINE */}

        {/* MAIN EDITORIAL TITLE */}
        <h1
          id="hero-heading"
          className="text-center"
          style={{
            animation: "fadeUp 0.9s ease-out 0.3s both",
          }}
        >
          <span
            className="block font-bold text-white"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(3rem, 8.5vw, 7rem)",
              lineHeight: 0.94,
              letterSpacing: "-0.035em",
              textShadow: "0 12px 45px rgba(0,0,0,0.28)",
            }}
          >
            BHAGAVADGITA
          </span>

          <span
            className="block font-bold mt-3"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.1rem, 6vw, 5rem)",
              lineHeight: 1,
              letterSpacing: "-0.025em",
              background:
                "linear-gradient(105deg, #a87822 0%, #d8b25b 35%, #f1d98b 50%, #c8962c 70%, #9c6b1b 100%)",
              backgroundSize: "220% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "goldShimmer 7s ease-in-out infinite",
            }}
          >
            VISHWA MAHOTSAV
          </span>

          <span
            className="block mt-4 text-[15px] md:text-xs uppercase"
            style={{
              color: "rgba(255,255,255,0.32)",
              letterSpacing: "0.5em",
            }}
          >
            2027
          </span>
        </h1>

        {/* TAGLINE */}
        <p
          className="mt-7 text-center italic"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1rem, 2.2vw, 1.35rem)",
            color: "rgba(255,255,255,0.62)",
            animation: "fadeUp 0.8s ease-out 0.42s both",
          }}
        >
          One Journey – Recitation to Realization
        </p>

        {/* GLOBAL IDENTITY */}
        <div
          className="mt-7 flex flex-wrap items-center justify-center"
          aria-label="18 Countries, 18 Languages, 18 Chapters"
          style={{
            animation: "fadeUp 0.8s ease-out 0.5s both",
          }}
        >
          <span
            className="text-[10px] md:text-xs uppercase"
            style={{
              color: "rgba(255,255,255,0.52)",
              letterSpacing: "0.16em",
            }}
          >
            <strong style={{ color: "#d5ad55" }}>18</strong> Countries
          </span>

          <span
            className="mx-3 md:mx-4"
            style={{ color: "rgba(200,150,44,0.28)" }}
          >
            ·
          </span>

          <span
            className="text-[10px] md:text-xs uppercase"
            style={{
              color: "rgba(255,255,255,0.52)",
              letterSpacing: "0.16em",
            }}
          >
            <strong style={{ color: "#d5ad55" }}>18</strong> Languages
          </span>

          <span
            className="mx-3 md:mx-4"
            style={{ color: "rgba(200,150,44,0.28)" }}
          >
            ·
          </span>

          <span
            className="text-[10px] md:text-xs uppercase"
            style={{
              color: "rgba(255,255,255,0.52)",
              letterSpacing: "0.16em",
            }}
          >
            <strong style={{ color: "#d5ad55" }}>18</strong> Chapters
          </span>
        </div>

        {/* EVENT DATES */}
        <div
          className="mt-10 flex flex-col md:flex-row items-center justify-center"
          style={{
            animation: "fadeUp 0.8s ease-out 0.58s both",
          }}
        >
          {/* CURTAIN RAISER */}
          <div className="text-center px-7 md:px-10">
            <p
              className="text-[9px] uppercase mb-2"
              style={{
                color: "rgba(200,150,44,0.58)",
                letterSpacing: "0.28em",
              }}
            >
              Global Curtain Raiser
            </p>

            <p
              className="text-base md:text-ig"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#d5ad55",
              }}
            >
              {EVENT_CONFIG.curtainRaiser.displayDate}
            </p>
          </div>

          {/* DATE DIVIDER */}
          <div
            className="hidden md:block w-px h-10"
            style={{
              background:
                "linear-gradient(180deg, transparent, rgba(200,150,44,0.32), transparent)",
            }}
          />

          {/* MAIN EVENT */}
          <div className="text-center px-7 md:px-10 mt-5 md:mt-0">
            <p
              className="text-[9px] uppercase mb-2"
              style={{
                color: "rgba(200,150,44,0.58)",
                letterSpacing: "0.28em",
              }}
            >
              Main Global Event
            </p>

            <p
              className="text-sm md:text-base"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#d5ad55",
              }}
            >
              {EVENT_CONFIG.mainEvent.displayDate}
            </p>

          </div>
        </div>

        {/* CTA BUTTONS */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10 mb-14 w-full max-w-2xl"
          style={{
            animation: "fadeUp 0.8s ease-out 0.66s both",
          }}
        >
          <Link
            href="/participate"
            className="w-full sm:w-auto min-w-[175px] rounded-full px-7 py-3.5 text-[11px] uppercase font-medium text-center transition-all duration-300"
            style={{
              background:
                "linear-gradient(135deg, #b98525, #d9b65e, #b98525)",
              color: "#071020",
              letterSpacing: "0.12em",
              boxShadow: "0 12px 35px rgba(184,133,37,0.15)",
            }}
          >
            Join the Movement
          </Link>

          <Link
            href="/patrons"
            className="w-full sm:w-auto min-w-[175px] rounded-full px-7 py-3.5 text-[11px] uppercase font-medium text-center transition-all duration-300"
            style={{
              background:"linear-gradient(135deg, #b98525, #d9b65e, #b98525)",
              color: "#071020",
              letterSpacing: "0.12em",
              boxShadow: "0 12px 35px rgba(184,133,37,0.15)",
            }}
          >
            Become a Patron
          </Link>

          <Link
            href="/partners"
            className="w-full sm:w-auto min-w-[175px] rounded-full px-7 py-3.5 text-[11px] uppercase font-medium text-center transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #b98525, #d9b65e, #b98525)",
              color: "#071020",
              letterSpacing: "0.12em",
              boxShadow: "0 12px 35px rgba(184,133,37,0.15)",
            }}
          >
            Partner with Us
          </Link>
        </div>

        {/* COUNTDOWNS */}
        <div
          className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7"
          style={{
            animation: "fadeUp 0.8s ease-out 0.74s both",
          }}
        >
          {[
            {
              label: EVENT_CONFIG.curtainRaiser.label,
              date: EVENT_CONFIG.curtainRaiser.date,
              primary: false,
            },
            {
              label: EVENT_CONFIG.mainEvent.label,
              date: EVENT_CONFIG.mainEvent.date,
              primary: true,
            },
          ].map((item) => (
            <div
              key={item.date}
              className="relative rounded-2xl p-6 md:p-7 overflow-hidden"
              style={{
                background: item.primary
                  ? "linear-gradient(145deg, rgba(200,150,44,0.055), rgba(5,14,32,0.58))"
                  : "rgba(255,255,255,0.018)",
                border: item.primary
                  ? "1px solid rgba(200,150,44,0.16)"
                  : "1px solid rgba(255,255,255,0.055)",
                boxShadow: item.primary
                  ? "0 18px 55px rgba(0,0,0,0.18)"
                  : "0 18px 55px rgba(0,0,0,0.14)",
                backdropFilter: "blur(10px)",
              }}
            >
              {item.primary && (
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(200,150,44,0.5), transparent)",
                  }}
                />
              )}

              <CountdownTimer
                targetDate={item.date}
                label={item.label}
              />
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM FADE */}
      <div
        className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(1,4,11,0.72))",
        }}
      />

      {/* SCROLL CUE */}
      <div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        aria-hidden="true"
        style={{
          opacity: 0.32,
          animation: "fadeUp 1s ease-out 1.2s both",
        }}
      >
        <span
          className="text-[8px] uppercase"
          style={{
            color: "rgba(255,255,255,0.62)",
            letterSpacing: "0.3em",
          }}
        >
          Scroll
        </span>

        <div
          className="w-px h-7"
          style={{
            background:
              "linear-gradient(180deg, rgba(200,150,44,0.5), transparent)",
          }}
        />
      </div>
    </section>
  );
}