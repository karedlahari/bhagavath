import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { GlobalCelebrationSection } from "@/components/sections/GlobalCelebrationSection";
import { GlobalConceptSection } from "@/components/sections/GlobalConceptSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { GlobalJourneySection } from "@/components/sections/GlobalJourneySection";
import { GrandExperienceSection } from "@/components/sections/GrandExperienceSection";
import { GlobalMessageSection } from "@/components/sections/GlobalMessageSection";
import { PatronCTASection } from "@/components/sections/PatronCTASection";
import { DisclaimerSection } from "@/components/sections/DisclaimerSection";

export const metadata: Metadata = {
  title:
    "Bhagavadgita Vishwa Mahotsav 2027 | One Journey - Recitation to Realization",
  description:
    "A landmark global spiritual and cultural initiative — 18 Countries, 18 Languages, 18 Chapters. Global Curtain Raiser: 20 December 2026. Main Global Event: 06 February 2027, Hyderabad, Telangana, India.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <GlobalCelebrationSection />
      <GlobalConceptSection />
      <JourneySection />
      <GlobalJourneySection />
      <GrandExperienceSection />
      <GlobalMessageSection />
      <PatronCTASection />
      <DisclaimerSection />
    </>
  );
}
