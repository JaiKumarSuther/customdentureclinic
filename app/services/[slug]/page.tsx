import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Phone, Sparkles, Users } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceImage } from "@/components/ui/ServiceImage";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { BookingButton } from "@/components/ui/BookingButton";
import { FinalCTA } from "@/components/sections/FinalCTA";
import {
  JsonLd,
  serviceSchema,
  faqSchema,
  breadcrumbSchema,
} from "@/lib/schema";
import { services, locations } from "@/lib/data";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.name} on the Sunshine Coast`,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} — Custom Denture Clinic`,
      description: service.oneLine,
      images: [service.imageUrl],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={serviceSchema(service.slug)!} />
      <JsonLd data={faqSchema(service.faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />

      <PageHero
        tone="teal"
        eyebrow={service.tagline}
        title={service.name}
        description={service.oneLine}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.shortName, path: `/services/${service.slug}` },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <BookingButton size="lg" label="Book free assessment" />
          <Button
            href={`tel:${locations[0].phoneTel}`}
            variant="secondary"
            size="lg"
            className="!bg-sand-50 !text-teal-900 hover:!bg-white"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {locations[0].phone}
          </Button>
        </div>
        {service.badge && (
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-coral-400/15 px-4 py-2 text-sm font-medium text-coral-200">
            <Sparkles className="h-4 w-4" aria-hidden />
            {service.badge}
          </div>
        )}
      </PageHero>

      {/* What it is + image + highlights */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
                  <ServiceImage
                    slug={service.slug}
                    src={service.imageUrl}
                    alt={`${service.name} at Custom Denture Clinic`}
                    sizes="(min-width: 1024px) 50vw, 90vw"
                    priority
                  />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <SectionHeading eyebrow="What it is" title={service.tagline} />
              <p className="mt-6 text-lg leading-relaxed text-ink-700">
                {service.whatItIs}
              </p>
              <ul className="mt-7 space-y-3">
                {service.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-700/10 text-teal-700">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    <span className="text-[15px] text-ink-800">{h}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Video embed if present */}
      {service.videoEmbed && (
        <Section spacing="sm">
          <Container size="narrow">
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-teal-900/10 bg-teal-900 shadow-lift">
                <div className="relative aspect-video">
                  <iframe
                    src={service.videoEmbed}
                    title={`${service.name} explainer video`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </div>
            </Reveal>
          </Container>
        </Section>
      )}

      {/* Process */}
      <Section className="bg-sand-100">
        <Container>
          <SectionHeading
            eyebrow="How it works"
            title="A clear, careful process."
          />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {service.process.map((step, idx) => (
              <li key={step.title}>
                <Reveal delay={Math.min(idx * 0.06, 0.4)}>
                  <div className="h-full rounded-2xl border border-teal-900/10 bg-sand-50 p-6 shadow-soft">
                    <span className="font-display text-3xl text-coral-400">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 font-display text-lg leading-tight text-teal-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-700">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Who it's for + Benefits */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="flex items-center gap-3">
                <Users className="h-6 w-6 text-coral-500" aria-hidden />
                <h2 className="font-display text-2xl text-teal-900">
                  Who it&apos;s for
                </h2>
              </div>
              <ul className="mt-6 space-y-3">
                {service.whoItsFor.map((w) => (
                  <li
                    key={w}
                    className="flex items-start gap-3 rounded-xl bg-sand-100 px-4 py-3"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral-500" aria-hidden />
                    <span className="text-[15px] text-ink-800">{w}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex items-center gap-3">
                <Sparkles className="h-6 w-6 text-coral-500" aria-hidden />
                <h2 className="font-display text-2xl text-teal-900">Benefits</h2>
              </div>
              <ul className="mt-6 space-y-3">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-700/10 text-teal-700">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    <span className="text-[15px] text-ink-800">{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Service FAQ */}
      <Section spacing="md" className="bg-sand-100">
        <Container size="narrow">
          <SectionHeading
            eyebrow="Good to know"
            title={`${service.shortName} questions, answered`}
            align="center"
          />
          <div className="mt-10 rounded-2xl border border-teal-900/10 bg-sand-50 px-7 shadow-soft sm:px-9">
            <Accordion items={service.faqs} />
          </div>
        </Container>
      </Section>

      {/* Related services */}
      <Section spacing="md">
        <Container>
          <SectionHeading eyebrow="Explore more" title="Related services" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/services/${o.slug}`}
                  className="group flex items-center justify-between rounded-2xl border border-teal-900/10 bg-sand-50 p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
                >
                  <div>
                    <h3 className="font-display text-lg text-teal-900">
                      {o.name}
                    </h3>
                    <p className="mt-1 text-sm text-ink-600">{o.tagline}</p>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-teal-700 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <FinalCTA />
    </>
  );
}
