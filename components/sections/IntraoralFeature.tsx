import Image from "next/image";
import { ScanLine, Check } from "lucide-react";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { intraoralFeature } from "@/lib/data";

const points = [
  "No messy impression trays — just a quick, comfortable scan",
  "Millimetre-accurate digital impressions",
  "Your denture design saved as a permanent digital backup",
];

export function IntraoralFeature() {
  return (
    <Section>
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative order-2 lg:order-1">
              <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 rounded-full bg-coral-200/60 blur-2xl sm:block" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
                <Image
                  src={intraoralFeature.src}
                  alt={intraoralFeature.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-700/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-eyebrow text-teal-700">
                <ScanLine className="h-3.5 w-3.5" aria-hidden />
                Latest technology
              </div>
              <SectionHeading
                title="Intraoral scanning, in-house."
                className="mt-5"
              />
              <p className="mt-5 text-lg leading-relaxed text-ink-700">
                We use advanced intraoral scanner technology for quick, comfortable
                and precise digital impressions — improving the fit, the finish and
                the whole experience.
              </p>
              <ul className="mt-7 space-y-3">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-700/10 text-teal-700">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    <span className="text-[15px] text-ink-800">{p}</span>
                  </li>
                ))}
              </ul>
              <Button href="/services/digital-dentures" variant="secondary" size="md" className="mt-8">
                Explore digital dentures
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
