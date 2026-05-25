import type { Metadata } from "next";
import { ImageOff } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import { GallerySection } from "@/components/sections/GallerySection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Gallery — Inside Our Clinics",
  description:
    "A look inside the Custom Denture Clinic clinics and in-house lab on the Sunshine Coast, plus before-and-after smile transformations.",
  alternates: { canonical: "/gallery" },
};

const placeholderCases = [
  "Full upper & lower set",
  "SEMCD suction denture",
  "Implant overdenture",
  "Immediate denture fit",
  "Flexible partial",
  "Digital CAD-CAM denture",
];

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Gallery", path: "/gallery" }])} />
      <PageHero
        eyebrow="Gallery"
        title="Inside our clinics & lab."
        description="Real photographs of our Sunshine Coast clinics, our in-house Sunshine Dental Lab, and the team. Click any image to view it larger."
        crumbs={[{ name: "Gallery", path: "/gallery" }]}
      />

      <GallerySection />

      {/* Before & after — genuinely needs consented patient photos */}
      <Section>
        <Container>
          <div className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl text-teal-900">
              Before &amp; after
            </h2>
            <p className="mt-3 text-lg text-ink-700">
              Smile transformations will appear here once we add consented patient
              photography. The cards below are clearly-marked placeholders — nothing
              is fabricated.
            </p>
          </div>

          {/* PLACEHOLDER — client to supply consented before/after patient photos. */}
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {placeholderCases.map((label, idx) => (
              <li key={label}>
                <Reveal delay={Math.min(idx * 0.05, 0.3)}>
                  <div className="overflow-hidden rounded-2xl border border-teal-900/10 bg-sand-50 shadow-soft">
                    <div className="grid grid-cols-2 gap-px bg-teal-900/10">
                      {(["Before", "After"] as const).map((stage) => (
                        <div
                          key={stage}
                          className="relative flex aspect-square flex-col items-center justify-center gap-2 bg-sand-100 text-ink-500"
                        >
                          <ImageOff className="h-7 w-7" aria-hidden />
                          <span className="text-xs font-semibold uppercase tracking-wide">
                            {stage}
                          </span>
                          <span className="text-[10px] uppercase tracking-wide text-coral-600">
                            Placeholder
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg text-teal-900">
                        {label}
                      </h3>
                      <p className="mt-1 text-sm text-ink-600">
                        Patient photo to be supplied
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <FinalCTA />
    </>
  );
}
