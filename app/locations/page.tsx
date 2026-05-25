import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { locations, serviceAreas } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Locations — Buderim & Caloundra",
  description:
    "Two denture clinics on the Sunshine Coast: Buderim (39 Main Street, next to our in-house lab) and Caloundra (Ocean Wave Medical Centre). Addresses, hours and directions.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Locations", path: "/locations" }])} />
      <PageHero
        eyebrow="Two locations"
        title="Find us on the Coast."
        description="Visit our flagship Buderim clinic, next door to our in-house Sunshine Dental Lab, or our Caloundra clinic inside Ocean Wave Medical Centre. Can't travel? Ask about our mobile service."
        crumbs={[{ name: "Locations", path: "/locations" }]}
      />

      <LocationsSection />

      <Section spacing="md">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-teal-900/10 bg-sand-50 p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <div>
                  <h2 className="font-display text-2xl text-teal-900">
                    {loc.suburb} clinic
                  </h2>
                  <p className="mt-1 text-sm text-ink-600">
                    Full details, parking and hours
                  </p>
                </div>
                <ArrowUpRight
                  className="h-6 w-6 text-teal-700 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-sand-100 p-7">
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-teal-700">
              Areas we serve
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {serviceAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-teal-900/10 bg-sand-50 px-4 py-1.5 text-sm text-ink-800"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <FinalCTA />
    </>
  );
}
