import { Award, Sparkles, Wrench } from "lucide-react";
import { Container, Section } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";

const items = [
  {
    icon: Award,
    value: "25+ yrs",
    label: "individual experience from each owner-prosthetist",
  },
  {
    icon: Sparkles,
    value: "Only",
    label: "SEMCD-certified prosthetists on the Sunshine Coast",
  },
  {
    icon: Wrench,
    value: "Same-day",
    label: "emergency repairs and reline service",
  },
];

export function StatsBand() {
  return (
    <Section spacing="md">
      <Container>
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={idx} delay={idx * 0.08}>
                <div className="group relative h-full rounded-2xl border border-teal-900/10 bg-sand-50 p-7 shadow-soft transition-all duration-300 ease-gentle hover:-translate-y-1 hover:shadow-lift">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-coral-400/40 to-transparent" />
                  <Icon
                    className="h-7 w-7 text-coral-500"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <div className="mt-5 font-display text-4xl text-teal-900">
                    {item.value}
                  </div>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-700">
                    {item.label}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
