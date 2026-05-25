import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceImage } from "@/components/ui/ServiceImage";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Denture Services on the Sunshine Coast",
  description:
    "Full and partial dentures, digital and suction (SEMCD) dentures, relines, emergency repairs, immediate dentures, copy dentures, overdentures and custom mouthguards — all made in our in-house lab.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services" }])} />
      <PageHero
        eyebrow="What we do"
        title="A denture solution for everyone."
        description="Whatever you need — from a single missing tooth to a full set, an emergency repair to the latest suction technique — there's an option that suits your mouth, budget and lifestyle. Every one made in our in-house Sunshine Dental Lab."
        crumbs={[{ name: "Services", path: "/services" }]}
      />

      <Section>
        <Container>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <li key={service.slug}>
                <Reveal delay={Math.min(idx * 0.05, 0.4)}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-teal-900/10 bg-sand-50 shadow-soft transition-all duration-300 ease-gentle hover:-translate-y-1 hover:shadow-lift"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <ServiceImage
                        slug={service.slug}
                        src={service.imageUrl}
                        alt={`${service.name} at Custom Denture Clinic`}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-teal-900/45 via-transparent to-transparent"
                        aria-hidden
                      />
                      {service.badge && (
                        <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-coral-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-teal-900 shadow-soft">
                          {service.badge}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <h2 className="font-display text-2xl leading-snug text-teal-900">
                        {service.name}
                      </h2>
                      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-700">
                        {service.oneLine}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 transition-all group-hover:gap-2.5 group-hover:text-coral-600">
                        Explore {service.shortName}
                        <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </span>
                    </div>
                  </Link>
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
