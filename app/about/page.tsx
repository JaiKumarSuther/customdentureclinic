import type { Metadata } from "next";
import Image from "next/image";
import { Globe, Heart, Microscope } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { TeamSection } from "@/components/sections/TeamSection";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { BookingButton } from "@/components/ui/BookingButton";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "About — Sunshine Coast Dental Prosthetists",
  description:
    "Custom Denture Clinic is a family-owned practice founded in 2015 by brothers Andre and Pierre Thevenau. Meet our AHPRA-registered prosthetists and visit our two clinics.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Heart,
    title: "Family-owned care",
    body: "Founded and still run by brothers Andre and Pierre. The same trusted faces, every appointment — never a revolving door of staff.",
  },
  {
    icon: Microscope,
    title: "Our own lab, next door",
    body: "Sunshine Dental Lab sits right beside our Buderim clinic. We monitor and adjust your dentures at every stage, using only quality materials.",
  },
  {
    icon: Globe,
    title: "Multilingual",
    body: "We speak English and fluent French, plus limited Mauritian Creole and Afrikaans — so more patients feel genuinely understood.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "About", path: "/about" }])}
      />
      <PageHero
        eyebrow="About us"
        title={
          <>
            Your smile, <span className="italic text-teal-700">our mission.</span>
          </>
        }
        description="A Sunshine Coast family business since 2015, built on the belief that everyone deserves the highest level of denture care — and to be treated with respect and understanding."
        crumbs={[{ name: "About", path: "/about" }]}
      >
        <BookingButton size="lg" label="Book a free assessment" />
      </PageHero>

      {/* Story */}
      <Section>
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-teal-800 shadow-lift">
                  <Image
                    src="https://www.customdentureclinic.com/wp-content/uploads/2024/08/DSC02782.webp"
                    alt="Inside the Custom Denture Clinic"
                    fill
                    sizes="(min-width: 1024px) 50vw, 90vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <SectionHeading
                eyebrow="Our story"
                title="Two brothers, one in-house lab, and 25+ years each."
              />
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-700">
                <p>
                  First established in 2015, Custom Denture Clinic now runs two
                  clinics on the Sunshine Coast, owned and managed by brothers
                  Andre and Pierre Thevenau. Both are qualified dental
                  technicians with more than 25 years of individual experience in
                  the dental industry.
                </p>
                <p>
                  Our Buderim clinic sits next door to our own dental laboratory,
                  Sunshine Dental Lab, where your dentures are manufactured. Our
                  Caloundra clinic is inside the Ocean Wave Medical Centre, easy
                  to find next to McDonald&apos;s and across from Aldi.
                </p>
                <p>
                  We provide a comprehensive range of treatments — partial and
                  full dentures, implant overdentures, flexible, suction and
                  digital dentures, plus emergency repairs, relines, polishing and
                  cleaning.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section spacing="md" className="bg-sand-100">
        <Container>
          <ul className="grid gap-6 md:grid-cols-3">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <li key={v.title}>
                  <Reveal delay={idx * 0.08}>
                    <div className="h-full rounded-2xl border border-teal-900/10 bg-sand-50 p-7 shadow-soft">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-coral-100 text-coral-600">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                      </div>
                      <h3 className="mt-5 font-display text-xl text-teal-900">
                        {v.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink-700">
                        {v.body}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <TeamSection />
      <LocationsSection />

      <Section spacing="sm">
        <Container size="narrow">
          <div className="rounded-2xl border border-teal-900/10 bg-sand-50 p-8 text-center shadow-soft">
            <p className="font-display text-xl text-teal-900">
              &ldquo;We believe everyone deserves the highest level of denture
              care, and to be treated with respect and understanding.&rdquo;
            </p>
            <p className="mt-3 text-sm text-ink-600">
              — Andre &amp; Pierre Thevenau, {site.name}
            </p>
          </div>
        </Container>
      </Section>

      <FinalCTA />
    </>
  );
}
