import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | Bhagavadgita Vishwa Mahotsav 2027",
};

export default function NotFound() {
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
          className="text-8xl font-bold mb-2"
          style={{ fontFamily: "'Playfair Display', serif", color: "rgba(255,255,255,0.08)" }}
        >
          404
        </h1>
        <h2
          className="text-2xl font-bold text-white mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Page Not Found
        </h2>
        <p className="text-white/50 text-sm mb-8 leading-relaxed">
          The path you seek does not exist here. Let us guide you back to the
          journey.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="btn-primary text-sm">
            Return Home
          </Link>
          <Link href="/contact" className="btn-secondary text-sm">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
