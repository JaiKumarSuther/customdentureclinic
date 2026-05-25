import Link from "next/link";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { placeholderTestimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <Section>
      <Container>
        {/* TODO: Client to supply 5–10 real Google reviews. Replace placeholderTestimonials in lib/data.ts. */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What patients say"
            title="Kind words from the Coast."
            description="These cards are placeholders showing the layout — the client will supply real Google reviews before launch."
          />
          <Link
            href="/reviews"
            className="text-sm font-medium text-teal-700 hover:text-teal-800"
          >
            All reviews →
          </Link>
        </div>

        <div className="mt-6 rounded-xl border border-coral-200 bg-coral-50 px-5 py-3 text-sm text-coral-700">
          <span className="font-semibold">Placeholder content.</span> The reviews
          below are clearly-marked samples. No patient testimonials have been
          fabricated — real Google reviews will be added by the client.
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {placeholderTestimonials.slice(0, 3).map((t, idx) => (
            <li key={idx} className="h-full">
              <Reveal delay={idx * 0.08} className="h-full">
                <TestimonialCard testimonial={t} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
