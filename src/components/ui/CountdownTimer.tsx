"use client";

import { useState, useEffect } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(target: string): TimeLeft {
  const diff = new Date(target).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days:    Math.floor(diff / 86_400_000),
    hours:   Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1_000) % 60),
  };
}

function Digit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, rgba(13,27,75,0.95), rgba(5,12,36,0.98))",
          border: "1px solid rgba(200,150,44,0.22)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.35), inset 0 1px 0 rgba(200,150,44,0.08)",
        }}
      >
        <span
          className="text-xl sm:text-2xl md:text-3xl font-bold tabular-nums"
          style={{
            fontFamily: "'Playfair Display', serif",
            background: "linear-gradient(135deg, #c8962c, #fbbf24)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
          aria-label={`${value} ${label}`}
        >
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-2 text-[10px] uppercase tracking-widest font-medium" style={{ color: "rgba(255,255,255,0.38)" }}>
        {label}
      </span>
    </div>
  );
}

function Colon() {
  return (
    <span
      className="text-xl sm:text-2xl font-bold self-start mt-3 select-none"
      style={{ color: "rgba(200,150,44,0.35)" }}
      aria-hidden="true"
    >
      :
    </span>
  );
}

export function CountdownTimer({
  targetDate,
  label,
}: {
  targetDate: string;
  label: string;
}) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(targetDate)
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const id = setInterval(
      () => setTimeLeft(calculateTimeLeft(targetDate)),
      1000
    );
    return () => clearInterval(id);
  }, [targetDate]);

  const isPast = new Date(targetDate) < new Date();

  /* SSR placeholder — prevents hydration mismatch */
  if (!mounted) {
    return (
      <div
        className="flex items-start justify-center gap-2 md:gap-3"
        aria-label={`Countdown to ${label} loading`}
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl animate-pulse"
            style={{ background: "rgba(13,27,75,0.7)" }}
          />
        ))}
      </div>
    );
  }

  return (
    <div role="timer" aria-label={`Countdown to ${label}`} aria-live="polite">
      <p
        className="text-center text-[10px] uppercase tracking-[0.2em] font-medium mb-4"
        style={{ color: "rgba(200,150,44,0.65)" }}
      >
        {isPast ? `${label} has taken place` : `Until ${label}`}
      </p>

      {!isPast && (
        <div className="flex items-start justify-center gap-2 sm:gap-3 md:gap-4">
          <Digit value={timeLeft.days}    label="Days" />
          <Colon />
          <Digit value={timeLeft.hours}   label="Hours" />
          <Colon />
          <Digit value={timeLeft.minutes} label="Mins" />
          <Colon />
          <Digit value={timeLeft.seconds} label="Secs" />
        </div>
      )}

      {isPast && (
        <p
          className="text-center text-lg italic"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#c8962c",
          }}
        >
          The journey continues…
        </p>
      )}
    </div>
  );
}
