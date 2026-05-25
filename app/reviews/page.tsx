import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { placeholderTestimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Patient Reviews & Testimonials",
  description:
    "Read what Sunshine Coast patients say about Custom Denture Clinic. Real Google reviews coming soon.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Reviews", path: "/reviews" }])} />
      <PageHero
        eyebrow="What patients say"
        title="Kind words from the Coast."
        description="We're proud of the relationships we build with our patients. Real Google reviews will appear here — the cards below are clearly-marked placeholders."
        crumbs={[{ name: "Reviews", path: "/reviews" }]}
      />

      <Section>
        <Container>
          {/* PLACEHOLDER — client to supply 5–10 real Google reviews. */}
          <div className="mb-10 rounded-xl border border-coral-200 bg-coral-50 px-5 py-4 text-sm text-coral-700">
            <span className="font-semibold">Placeholder content.</span> These
            testimonials are sample text to demonstrate layout. No reviews have
            been fabricated. Before launch, the client will supply real Google
            reviews (and we&apos;ll wire in a live Google Reviews widget with
            Review schema for star ratings in search).
          </div>

          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {placeholderTestimonials.map((t, idx) => (
              <li key={idx} className="h-full">
                <Reveal delay={Math.min(idx * 0.06, 0.4)} className="h-full">
                  <TestimonialCard testimonial={t} />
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
