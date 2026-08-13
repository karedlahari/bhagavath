"use client";

import Link from "next/link";
import { MandalaBackground } from "@/components/ui/MandalaBackground";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { EVENT_CONFIG } from "@/content/config";

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      aria-labelledby="hero-heading"
      style={{
        background:
          "radial-gradient(circle at 50% 18%, rgba(200,150,44,0.13) 0%, transparent 28%), linear-gradient(180deg, #01050d 0%, #030a18 38%, #071537 70%, #020713 100%)",
      }}
    >
      <MandalaBackground />

      {/* Premium ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at center top, rgba(251,191,36,0.08) 0%, transparent 48%)",
        }}
      />

      {/* Gold atmospheric glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse, rgba(200,150,44,0.12) 0%, rgba(200,150,44,0.035) 38%, transparent 72%)",
          filter: "blur(20px)",
        }}
      />

      {/* Decorative gold line */}
      <div
        className="absolute top-24 left-1/2 -translate-x-1/2 w-24 h-px pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(251,191,36,0.7), transparent)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 section-container flex flex-col items-center text-center pt-28 pb-20 md:pt-32 md:pb-24">

        {/* Sanskrit mantra */}
        <div
          className="flex flex-col items-center mb-6"
          style={{
            animation: "fadeUp 0.7s ease-out 0.1s both",
          }}
        >
          <p
            className="devanagari text-sm md:text-base tracking-[0.18em]"
            style={{
              color: "rgba(251,191,36,0.82)",
              textShadow: "0 0 24px rgba(251,191,36,0.18)",
            }}
            aria-label="Om Namo Bhagavate Vasudevaya"
          >
            ॐ नमो भगवते वासुदेवाय
          </p>

          <div
            className="mt-3 w-12 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(200,150,44,0.55), transparent)",
            }}
          />
        </div>

        {/* Premium eyebrow */}
        <div
          className="inline-flex items-center gap-3 rounded-full px-5 py-2.5 mb-8"
          style={{
            animation: "fadeUp 0.7s ease-out 0.2s both",
            background:
              "linear-gradient(135deg, rgba(200,150,44,0.12), rgba(255,255,255,0.035))",
            border: "1px solid rgba(251,191,36,0.25)",
            boxShadow:
              "0 8px 30px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.06)",
            backdropFilter: "blur(12px)",
          }}
        >
          <span
            className="relative flex items-center justify-center w-2 h-2"
            aria-hidden="true"
          >
            <span
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: "#fbbf24",
                boxShadow: "0 0 12px rgba(251,191,36,0.8)",
              }}
            />
            <span
              className="absolute w-4 h-4 rounded-full"
              style={{
                border: "1px solid rgba(251,191,36,0.35)",
                animation:
                  "pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite",
              }}
            />
          </span>

          <span
            className="text-[10px] md:text-xs font-medium"
            style={{
              color: "rgba(255,255,255,0.78)",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
            }}
          >
            Global Spiritual &amp; Cultural Initiative
          </span>
        </div>

        {/* Main title */}
        <div
          className="relative"
          style={{
            animation: "fadeUp 0.7s ease-out 0.3s both",
          }}
        >
          {/* Soft glow behind title */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[70%] pointer-events-none"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse, rgba(200,150,44,0.11), transparent 68%)",
              filter: "blur(24px)",
            }}
          />

          <h1
            id="hero-heading"
            className="relative"
          >
            <span
              className="block font-bold text-white leading-[0.98]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2.8rem, 8vw, 6.5rem)",
                letterSpacing: "-0.025em",
                textShadow: "0 10px 40px rgba(0,0,0,0.35)",
              }}
            >
              Bhagavadgita
            </span>

            <span
              className="block font-bold leading-[1.05] mt-2"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.9rem, 6vw, 4.7rem)",
                letterSpacing: "-0.02em",
                background:
                  "linear-gradient(110deg, #a66f17 0%, #e2ad3d 25%, #ffe39a 48%, #fbbf24 65%, #a66f17 100%)",
                backgroundSize: "250% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: "goldShimmer 5s ease-in-out infinite",
                filter: "drop-shadow(0 8px 25px rgba(200,150,44,0.16))",
              }}
            >
              Vishwa Mahotsav
            </span>

            <span
              className="block mt-2 text-sm md:text-lg font-medium tracking-[0.42em] uppercase"
              style={{
                color: "rgba(255,255,255,0.48)",
              }}
            >
              2027
            </span>
          </h1>
        </div>

        {/* Tagline */}
        <p
          className="mt-7 mb-7 italic font-light"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
            color: "rgba(255,255,255,0.68)",
            animation: "fadeUp 0.7s ease-out 0.4s both",
          }}
        >
          One Journey —{" "}
          <span style={{ color: "rgba(251,191,36,0.9)" }}>
            Recitation to Realization
          </span>
        </p>

        {/* 18 × 18 × 18 */}
        <div
          className="flex flex-wrap items-center justify-center gap-3 md:gap-0 mb-9"
          style={{
            animation: "fadeUp 0.7s ease-out 0.48s both",
          }}
          aria-label="18 Countries, 18 Languages, 18 Chapters"
        >
          {["18 Countries", "18 Languages", "18 Chapters"].map(
            (item, i) => (
              <span
                key={item}
                className="flex items-center"
              >
                <span
                  className="px-3 md:px-5 text-xs md:text-sm font-medium tracking-wide"
                  style={{
                    color: "rgba(255,255,255,0.68)",
                  }}
                >
                  <span
                    style={{
                      color: "#fbbf24",
                      fontWeight: 700,
                    }}
                  >
                    {item.split(" ")[0]}
                  </span>{" "}
                  {item.substring(item.indexOf(" ") + 1)}
                </span>

                {i < 2 && (
                  <span
                    className="hidden md:block w-px h-4"
                    style={{
                      background: "rgba(251,191,36,0.25)",
                    }}
                    aria-hidden="true"
                  />
                )}
              </span>
            )
          )}
        </div>

        {/* Event information */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl mb-10"
          style={{
            animation: "fadeUp 0.7s ease-out 0.54s both",
          }}
        >
          {/* Curtain raiser */}
          <div
            className="rounded-2xl px-6 py-5"
            style={{
              background:
                "linear-gradient(145deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow:
                "0 15px 45px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.04)",
              backdropFilter: "blur(12px)",
            }}
          >
            <p
              className="text-[10px] uppercase tracking-[0.25em] mb-2"
              style={{
                color: "rgba(255,255,255,0.38)",
              }}
            >
              Global Curtain Raiser
            </p>

            <p
              className="font-semibold text-base md:text-lg"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "rgba(255,255,255,0.9)",
              }}
            >
              20 December 2026
            </p>
          </div>

          {/* Main event */}
          <div
            className="rounded-2xl px-6 py-5 relative overflow-hidden"
            style={{
              background:
                "linear-gradient(145deg, rgba(200,150,44,0.10), rgba(255,255,255,0.025))",
              border: "1px solid rgba(251,191,36,0.22)",
              boxShadow:
                "0 15px 45px rgba(0,0,0,0.2), 0 0 35px rgba(200,150,44,0.05), inset 0 1px 0 rgba(255,255,255,0.06)",
              backdropFilter: "blur(12px)",
            }}
          >
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(251,191,36,0.7), transparent)",
              }}
              aria-hidden="true"
            />

            <p
              className="text-[10px] uppercase tracking-[0.25em] mb-2"
              style={{
                color: "rgba(251,191,36,0.62)",
              }}
            >
              Main Global Event
            </p>

            <p
              className="font-semibold text-base md:text-lg"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#fbbf24",
              }}
            >
              06 February 2027
            </p>

            <p
              className="text-xs mt-1"
              style={{
                color: "rgba(255,255,255,0.42)",
              }}
            >
              Hyderabad • Telangana • India
            </p>
          </div>
        </div>

        {/* Premium CTA buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14 w-full max-w-2xl"
          style={{
            animation: "fadeUp 0.7s ease-out 0.62s both",
          }}
        >
          <Link
            href="/participate"
            className="group relative w-full sm:w-auto min-w-[180px] overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold text-center transition-all duration-300"
            style={{
              background:
                "linear-gradient(135deg, #c8962c, #fbbf24, #c8962c)",
              backgroundSize: "200% 100%",
              color: "#081020",
              boxShadow:
                "0 10px 30px rgba(200,150,44,0.22), inset 0 1px 0 rgba(255,255,255,0.35)",
            }}
          >
            Join the Movement
          </Link>

          <Link
            href="/patrons"
            className="w-full sm:w-auto min-w-[180px] rounded-full px-7 py-3.5 text-sm font-semibold text-center transition-all duration-300"
            style={{
              background: "rgba(255,255,255,0.045)",
              color: "rgba(255,255,255,0.88)",
              border: "1px solid rgba(251,191,36,0.22)",
              boxShadow:
                "0 10px 30px rgba(0,0,0,0.16), inset 0 1px 0 rgba(255,255,255,0.05)",
              backdropFilter: "blur(10px)",
            }}
          >
            Become a Patron
          </Link>

          <Link
            href="/partners"
            className="w-full sm:w-auto min-w-[180px] rounded-full px-7 py-3.5 text-sm font-semibold text-center transition-all duration-300"
            style={{
              background: "transparent",
              color: "rgba(255,255,255,0.65)",
              border: "1px solid rgba(255,255,255,0.10)",
            }}
          >
            Partner with Us
          </Link>
        </div>

        {/* Countdown */}
        <div
          className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7"
          style={{
            animation: "fadeUp 0.7s ease-out 0.72s both",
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
              className="relative rounded-3xl p-6 md:p-7 overflow-hidden"
              style={{
                background: item.primary
                  ? "linear-gradient(145deg, rgba(200,150,44,0.10), rgba(7,21,55,0.72))"
                  : "linear-gradient(145deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))",
                border: item.primary
                  ? "1px solid rgba(251,191,36,0.22)"
                  : "1px solid rgba(255,255,255,0.07)",
                boxShadow: item.primary
                  ? "0 20px 55px rgba(0,0,0,0.24), 0 0 35px rgba(200,150,44,0.05), inset 0 1px 0 rgba(255,255,255,0.05)"
                  : "0 20px 55px rgba(0,0,0,0.20), inset 0 1px 0 rgba(255,255,255,0.04)",
                backdropFilter: "blur(14px)",
              }}
            >
              {item.primary && (
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(251,191,36,0.7), transparent)",
                  }}
                  aria-hidden="true"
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

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(1,5,13,0.75))",
        }}
      />

      {/* Scroll cue */}
      <div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        aria-hidden="true"
        style={{
          opacity: 0.38,
          animation: "fadeUp 1s ease-out 1.2s both",
        }}
      >
        <span
          className="text-[9px] uppercase tracking-[0.3em]"
          style={{
            color: "rgba(255,255,255,0.65)",
          }}
        >
          Scroll
        </span>

        <div
          className="w-px h-8"
          style={{
            background:
              "linear-gradient(180deg, rgba(251,191,36,0.65), transparent)",
          }}
        />
      </div>
    </section>
  );
}