import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/lib/data";

export function ProcessTimeline() {
  return (
    <Section className="relative overflow-hidden bg-teal-900 text-sand-50">
      <div className="absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-coral-400/15 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-teal-700/40 blur-3xl" />
      <Container className="relative">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              Free assessment to finished smile,
              <br className="hidden md:block" /> step by careful step.
            </>
          }
          description="No surprises, no pressure. We explain options clearly, quote upfront, and check in after fitting."
          variant="light"
        />

        <ol className="mt-16 grid gap-6 md:grid-cols-5">
          {processSteps.map((step, idx) => (
            <li key={step.title} className="relative">
              <Reveal delay={Math.min(idx * 0.08, 0.4)}>
                <div className="rounded-2xl border border-sand-100/10 bg-teal-800/60 p-6 backdrop-blur-sm">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-3xl text-coral-300">
                      0{idx + 1}
                    </span>
                    <span className="h-px flex-1 bg-sand-100/20" aria-hidden />
                  </div>
                  <h3 className="mt-4 font-display text-lg leading-tight text-sand-50">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-sand-100/80">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
