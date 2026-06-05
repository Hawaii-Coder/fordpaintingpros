import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { Gallery } from "@/components/sections/Gallery";
import { PageHero } from "@/components/sections/PageHero";
import { PropertiesSection } from "@/components/sections/PropertiesSection";
import { Reviews } from "@/components/sections/Reviews";
import { ServicesGrid } from "@/components/sections/ServicesGrid";

export const metadata: Metadata = {
  title: "Services & Projects | Ford Painting Professionals — Wahiawa, HI",
  description:
    "Interior & exterior painting, waterproofing, concrete spall repair, power washing, wallpapering, and epoxy coatings across Oahu. See Ford Painting Professionals' services and project photos. Call (808) 216-0272.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services & Work"
        title="What We Do — And What We're Known For"
        description="Painting is the specialty. Waterproofing, concrete spall repair, power washing, wallpapering, and epoxy coatings — all done by the same crew, to the same standard."
      />
      <ServicesGrid showHeader={false} />
      <Gallery />
      <PropertiesSection />
      <Reviews />
      <ContactSection />
    </>
  );
}
