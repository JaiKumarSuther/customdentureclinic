import type { Metadata } from "next";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { BookingButton } from "@/components/ui/BookingButton";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { locations, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Custom Denture Clinic. Call Buderim (07) 5317 1023 or Caloundra (07) 5315 8076, email us, or send an enquiry. Two Sunshine Coast locations.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <PageHero
        eyebrow="Get in touch"
        title="We'd love to help."
        description="Have a question or want to book? Call either clinic, send an enquiry below, or book online any time. Our friendly team will gladly help."
        crumbs={[{ name: "Contact", path: "/contact" }]}
      >
        <BookingButton size="lg" label="Book online" />
      </PageHero>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Form */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="rounded-3xl border border-teal-900/10 bg-sand-50 p-7 shadow-soft sm:p-9">
                  <h2 className="font-display text-2xl text-teal-900">
                    Send an enquiry
                  </h2>
                  <p className="mt-2 text-[15px] text-ink-700">
                    Fill in your details and we&apos;ll get back to you.
                  </p>
                  <div className="mt-7">
                    <ContactForm />
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Details */}
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="space-y-5">
                  {locations.map((loc) => (
                    <div
                      key={loc.slug}
                      className="rounded-2xl border border-teal-900/10 bg-sand-50 p-6 shadow-soft"
                    >
                      <h3 className="font-display text-xl text-teal-900">
                        {loc.suburb}
                      </h3>
                      <dl className="mt-4 space-y-2.5 text-[15px]">
                        <div className="flex gap-3">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-coral-500" aria-hidden />
                          <span className="text-ink-800">{loc.address}</span>
                        </div>
                        <div className="flex gap-3">
                          <Phone className="mt-0.5 h-4 w-4 shrink-0 text-coral-500" aria-hidden />
                          <a
                            href={`tel:${loc.phoneTel}`}
                            className="font-semibold text-teal-800 hover:underline"
                          >
                            {loc.phone}
                          </a>
                        </div>
                      </dl>
                    </div>
                  ))}

                  <div className="rounded-2xl border border-teal-900/10 bg-sand-50 p-6 shadow-soft">
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-coral-500" aria-hidden />
                      <a
                        href={`mailto:${site.email}`}
                        className="text-teal-800 hover:underline"
                      >
                        {site.email}
                      </a>
                    </div>
                    <div className="mt-4 flex gap-3">
                      <a
                        href={site.social.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-teal-900/15 text-teal-700 transition-colors hover:bg-teal-700 hover:text-sand-50"
                      >
                        <Facebook className="h-4 w-4" aria-hidden />
                      </a>
                      <a
                        href={site.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-teal-900/15 text-teal-700 transition-colors hover:bg-teal-700 hover:text-sand-50"
                      >
                        <Instagram className="h-4 w-4" aria-hidden />
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Maps */}
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {locations.map((loc) => (
              <div
                key={loc.slug}
                className="overflow-hidden rounded-2xl border border-teal-900/10 shadow-soft"
              >
                <div className="relative aspect-[16/9] bg-teal-100">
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
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
