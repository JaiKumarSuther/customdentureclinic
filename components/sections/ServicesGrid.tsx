import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceImage } from "@/components/ui/ServiceImage";
import { services } from "@/lib/data";

export function ServicesGrid() {
  return (
    <Section id="services" className="bg-sand-100">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                A complete range of denture care,
                <br className="hidden md:block" />
                <span className="italic text-teal-700"> made on-site.</span>
              </>
            }
            description="Every service crafted in our in-house Sunshine Dental Lab. Free assessment, no referral needed."
          />
          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-coral-600"
          >
            View all services
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <li key={service.slug} className="h-full">
              <Reveal delay={Math.min(idx * 0.05, 0.4)} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

function ServiceCard({ service }: { service: (typeof services)[number] }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-teal-900/10 bg-sand-50 shadow-soft transition-all duration-300 ease-gentle hover:-translate-y-1.5 hover:border-teal-700/20 hover:shadow-lift"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <ServiceImage
          slug={service.slug}
          src={service.imageUrl}
          alt={`${service.name} at Custom Denture Clinic`}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        {/* gradient scrim for legibility + depth */}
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

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl leading-snug text-teal-900">
          {service.name}
        </h3>
        <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-ink-700">
          {service.oneLine}
        </p>
        <div className="mt-5 flex items-center gap-1.5 border-t border-teal-900/10 pt-4 text-sm font-semibold text-teal-700 transition-colors group-hover:text-coral-600">
          Learn more
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </div>
      </div>
    </Link>
  );
}
