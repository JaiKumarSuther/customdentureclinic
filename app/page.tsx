import { Hero } from "@/components/sections/Hero";
import { TrustMarquee } from "@/components/sections/TrustMarquee";
import { StatsBand } from "@/components/sections/StatsBand";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { IntraoralFeature } from "@/components/sections/IntraoralFeature";
import { WhyUs } from "@/components/sections/WhyUs";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { TeamSection } from "@/components/sections/TeamSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd, faqSchema } from "@/lib/schema";
import { generalFaqs } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(generalFaqs.slice(0, 8))} />
      <Hero />
      <TrustMarquee />
      <StatsBand />
      <ServicesGrid />
      <IntraoralFeature />
      <WhyUs />
      <ProcessTimeline />
      <TeamSection compact />
      <GallerySection />
      <LocationsSection />
      <Testimonials />
      <FAQSection
        items={generalFaqs.slice(0, 8)}
        description="A few common questions from new patients. See the full FAQ for more."
      />
      <FinalCTA />
    </>
  );
}
