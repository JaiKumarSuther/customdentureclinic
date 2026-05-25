import { SmartImage } from "@/components/ui/SmartImage";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { team } from "@/lib/data";

export function TeamSection({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Meet your prosthetists"
          title={
            <>
              Three AHPRA-registered faces,
              <br className="hidden md:block" /> every appointment.
            </>
          }
          description={
            compact
              ? undefined
              : "You'll see the same prosthetist from your free assessment through to follow-up — small practice, deep care."
          }
        />

        <ul className="mt-14 grid gap-7 md:grid-cols-3">
          {team.map((person, idx) => (
            <li key={person.slug} className="h-full">
              <Reveal delay={idx * 0.08} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-teal-900/10 bg-sand-50 shadow-soft transition-all duration-300 ease-gentle hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative aspect-square overflow-hidden bg-sand-200">
                    <SmartImage
                      src={person.photoUrl}
                      alt={`${person.name} — ${person.role}`}
                      fill
                      unoptimized
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl leading-tight text-teal-900">
                      {person.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-coral-600">
                      {person.role}
                    </p>
                    <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-teal-900/10 pt-4 text-xs">
                      <div>
                        <dt className="font-semibold uppercase tracking-wide text-teal-700">
                          AHPRA No.
                        </dt>
                        <dd className="mt-1 font-mono text-ink-800">
                          {person.ahpraNo}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold uppercase tracking-wide text-teal-700">
                          Experience
                        </dt>
                        <dd className="mt-1 text-ink-800">{person.experience}</dd>
                      </div>
                    </dl>
                    {!compact && (
                      <p className="mt-5 text-[15px] leading-relaxed text-ink-700">
                        {person.bio}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
