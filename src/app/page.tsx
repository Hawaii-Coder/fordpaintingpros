import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Hero } from "@/components/sections/Hero";
import { ReviewTeaser } from "@/components/sections/ReviewTeaser";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { TrustStrip } from "@/components/sections/TrustStrip";

export default function Page() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <AboutSection teaser />
      <ServicesPreview />
      <GalleryPreview />
      <ReviewTeaser />
      <ContactSection />
    </>
  );
}
