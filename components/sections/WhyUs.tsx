import {
  MapPin,
  UserCheck,
  ShieldCheck,
  Heart,
  PhoneCall,
  Smile,
  Truck,
  TicketCheck,
} from "lucide-react";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { whyChooseUs } from "@/lib/data";

const icons = [
  MapPin,
  UserCheck,
  ShieldCheck,
  Heart,
  PhoneCall,
  Truck,
  TicketCheck,
  Smile,
];

export function WhyUs() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Why choose us"
          title={
            <>
              The most respected
              <br className="hidden md:block" /> family practice on the coast.
            </>
          }
          description="We're not corporate. We're not a chain. We're two brothers, an in-house lab, and a small team who genuinely want every patient comfortable."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((reason, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <li key={reason.title} className="h-full">
                <Reveal delay={Math.min(idx * 0.05, 0.4)} className="h-full">
                  <div className="h-full rounded-2xl border border-teal-900/10 bg-sand-50 p-6 transition-all duration-300 ease-gentle hover:-translate-y-1 hover:shadow-soft">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-700/10 text-teal-700">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </div>
                    <h3 className="mt-5 font-display text-lg leading-tight text-teal-900">
                      {reason.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-700">
                      {reason.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
