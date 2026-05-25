import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { locations } from "@/lib/data";

export function LocationsSection() {
  return (
    <Section className="bg-sand-100">
      <Container>
        <SectionHeading
          eyebrow="Two locations"
          title="Easy to find from anywhere on the Coast."
          description="Pop into our flagship Buderim clinic — next door to our in-house dental lab — or visit our second clinic in Caloundra inside Ocean Wave Medical Centre."
        />

        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          {locations.map((loc, idx) => (
            <Reveal key={loc.slug} delay={idx * 0.1} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-teal-900/10 bg-sand-50 shadow-soft">
                <div className="relative aspect-[16/9] w-full bg-teal-100">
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
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl leading-tight text-teal-900">
                        {loc.name}
                      </h3>
                    </div>
                    <a
                      href={loc.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-teal-700/30 px-4 py-1.5 text-xs font-semibold text-teal-700 transition-colors hover:bg-teal-700 hover:text-sand-50"
                    >
                      Directions
                      <ArrowUpRight className="h-3 w-3" aria-hidden />
                    </a>
                  </div>

                  <dl className="mt-5 space-y-3 text-[15px]">
                    <div className="flex gap-3">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-coral-500" aria-hidden />
                      <span className="text-ink-800">{loc.address}</span>
                    </div>
                    <div className="flex gap-3">
                      <Phone className="mt-1 h-4 w-4 shrink-0 text-coral-500" aria-hidden />
                      <a
                        href={`tel:${loc.phoneTel}`}
                        className="font-semibold text-teal-800 underline-offset-2 hover:underline"
                      >
                        {loc.phone}
                      </a>
                    </div>
                    <div className="flex gap-3">
                      <Clock className="mt-1 h-4 w-4 shrink-0 text-coral-500" aria-hidden />
                      <div className="text-ink-800">
                        <div>
                          <span className="text-ink-600">Reception:</span>{" "}
                          {loc.hours.reception}
                        </div>
                        {loc.hours.reception !== loc.hours.consults && (
                          <div>
                            <span className="text-ink-600">Consults:</span>{" "}
                            {loc.hours.consults}
                          </div>
                        )}
                      </div>
                    </div>
                  </dl>

                  {loc.notes.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {loc.notes.map((note) => (
                        <li
                          key={note}
                          className="rounded-full bg-teal-700/8 px-3 py-1 text-xs text-teal-800"
                        >
                          {note}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
