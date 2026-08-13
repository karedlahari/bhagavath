"use client";

import { cn } from "@/lib/utils";
import type { CSSProperties, ElementType, ReactNode } from "react";

// ─── SectionWrapper ───────────────────────────────────────────────────────────
interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div" | "article";
  background?: "navy" | "dark" | "gradient" | "transparent";
  style?: CSSProperties;
}

const BG_STYLES: Record<string, { className: string; style?: CSSProperties }> = {
  navy:        { className: "bg-navy-900" },
  dark:        { className: "bg-navy-950" },
  gradient:    { className: "", style: { background: "linear-gradient(180deg, #050c24 0%, #0d1b4b 50%, #050c24 100%)" } },
  transparent: { className: "bg-transparent" },
};

export function SectionWrapper({
  children,
  className,
  id,
  as: Tag = "section",
  background = "dark",
  style,
}: SectionWrapperProps) {
  const bg = BG_STYLES[background] ?? BG_STYLES.dark;

  return (
    <Tag
      id={id}
      className={cn(
        "relative py-16 md:py-24 lg:py-28 overflow-hidden",
        bg.className,
        className
      )}
      style={{ ...bg.style, ...style }}
    >
      {children}
    </Tag>
  );
}

// ─── SectionHeading ───────────────────────────────────────────────────────────
interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  titleGold?: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  titleGold,
  subtitle,
  centered = true,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        centered ? "text-center" : "text-left",
        "mb-12 md:mb-16",
        className
      )}
    >
      {eyebrow && (
        <p className="text-gold-400 text-xs uppercase tracking-[0.25em] font-medium mb-4">
          {eyebrow}
        </p>
      )}

      <h2 className="section-heading text-white mb-4">
        {title}
        {titleGold && (
          <>
            {" "}
            <span className="text-gold-gradient">{titleGold}</span>
          </>
        )}
      </h2>

      {centered ? (
        <div className="gold-divider mb-6" />
      ) : (
        <div className="gold-divider-left mb-6" />
      )}

      {subtitle && (
        <p className={cn("section-subheading", centered && "max-w-2xl mx-auto")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ─── DisclaimerBadge ──────────────────────────────────────────────────────────
export function DisclaimerBadge({ text }: { text: string }) {
  return (
    <div
      className="inline-flex items-start gap-2 rounded-xl px-4 py-3 text-xs leading-relaxed max-w-2xl"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        color: "rgba(255,255,255,0.5)",
      }}
      role="note"
    >
      <span
        className="flex-shrink-0 mt-0.5"
        style={{ color: "rgba(200,150,44,0.6)" }}
        aria-hidden="true"
      >
        ℹ
      </span>
      <span>{text}</span>
    </div>
  );
}
