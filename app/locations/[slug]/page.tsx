import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Car, Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { BookingButton } from "@/components/ui/BookingButton";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { locations, site } from "@/lib/data";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = locations.find((l) => l.slug === slug);
  if (!loc) return {};
  return {
    title: `${loc.suburb} Denture Clinic`,
    description: `Custom Denture Clinic ${loc.suburb} — ${loc.address}. Phone ${loc.phone}. ${loc.hours.reception}. Free assessment, no referral needed.`,
    alternates: { canonical: `/locations/${loc.slug}` },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = locations.find((l) => l.slug === slug);
  if (!loc) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Locations", path: "/locations" },
          { name: loc.suburb, path: `/locations/${loc.slug}` },
        ])}
      />
      <PageHero
        eyebrow="Clinic"
        title={`${loc.suburb}`}
        description={loc.address}
        crumbs={[
          { name: "Locations", path: "/locations" },
          { name: loc.suburb, path: `/locations/${loc.slug}` },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <BookingButton size="lg" label="Book a free assessment" />
          <Button href={`tel:${loc.phoneTel}`} variant="outline" size="lg">
            <Phone className="h-4 w-4" aria-hidden />
            {loc.phone}
          </Button>
        </div>
      </PageHero>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-teal-900/10 shadow-lift">
                <div className="relative aspect-[4/3] bg-teal-100">
                  <iframe
                    src={loc.mapEmbed}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Map of ${loc.name}`}
                    className="absolute inset-0"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <SectionHeading
                eyebrow="Visit us"
                title={`Your ${loc.suburb} clinic`}
              />
              <dl className="mt-7 space-y-5">
                <Detail icon={MapPin} label="Address">
                  {loc.address}
                </Detail>
                <Detail icon={Phone} label="Phone">
                  <a
                    href={`tel:${loc.phoneTel}`}
                    className="font-semibold text-teal-800 hover:underline"
                  >
                    {loc.phone}
                  </a>
                </Detail>
                <Detail icon={Mail} label="Email">
                  <a
                    href={`mailto:${site.email}`}
                    className="text-teal-800 hover:underline"
                  >
                    {site.email}
                  </a>
                </Detail>
                <Detail icon={Clock} label="Hours">
                  <div>Reception: {loc.hours.reception}</div>
                  {loc.hours.reception !== loc.hours.consults && (
                    <div>Consultations: {loc.hours.consults}</div>
                  )}
                </Detail>
                <Detail icon={Car} label="Getting here">
                  <ul className="space-y-1">
                    {loc.notes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </Detail>
              </dl>

              <a
                href={loc.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-teal-700 px-6 py-3 text-sm font-medium text-sand-50 transition-colors hover:bg-teal-800"
              >
                Get directions
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </Reveal>
          </div>
        </Container>
      </Section>

      <FinalCTA />
    </>
  );
}

function Detail({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-700/10 text-teal-700">
        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
      </span>
      <div>
        <dt className="text-xs font-semibold uppercase tracking-wide text-teal-700">
          {label}
        </dt>
        <dd className="mt-1 text-[15px] leading-relaxed text-ink-800">
          {children}
        </dd>
      </div>
    </div>
  );
}
