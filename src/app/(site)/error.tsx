"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "linear-gradient(180deg, #020810, #0d1b4b)" }}
    >
      <div className="text-center max-w-lg">
        <p className="text-gold-400 devanagari text-base mb-6">
          ॐ नमो भगवते वासुदेवाय
        </p>
        <h1
          className="text-2xl font-bold text-white mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Something Went Wrong
        </h1>
        <p className="text-white/50 text-sm mb-8 leading-relaxed">
          We encountered an unexpected error. Please try again or return to the
          home page.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={reset} className="btn-primary text-sm">
            Try Again
          </button>
          <Link href="/" className="btn-secondary text-sm">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
