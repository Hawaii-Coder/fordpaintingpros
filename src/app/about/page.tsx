import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ParallaxQuote } from "@/components/sections/ParallaxQuote";
import { SectorsSection } from "@/components/sections/SectorsSection";
import { WhySection } from "@/components/sections/WhySection";

export const metadata: Metadata = {
  title: "About Dean Ford | Ford Painting Professionals — Wahiawa, HI",
  description:
    "Meet Dean Ford — president of Ford Painting Professionals. Licensed CT-25781, serving all of Oahu since 2003 with a crew of 20. Painting, waterproofing, and concrete spall repair.",
};

export default function AboutPage() {
  return (
    <>
      <AboutSection />
      <SectorsSection />
      <WhySection />
      <ParallaxQuote />
      <ContactSection />
    </>
  );
}
