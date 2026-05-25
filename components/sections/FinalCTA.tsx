import { Phone } from "lucide-react";
import { Container, Section } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { BookingButton } from "@/components/ui/BookingButton";
import { Reveal } from "@/components/ui/Reveal";
import { locations } from "@/lib/data";

export function FinalCTA({
  title = "Ready for a smile that feels like yours?",
  description = "Book a free, no-obligation assessment with an AHPRA-registered prosthetist. No referral needed.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Section spacing="md">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-teal-800 px-7 py-14 text-center shadow-lift sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-coral-400/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-teal-600/40 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl leading-tight text-sand-50 sm:text-4xl md:text-[2.75rem]">
                {title}
              </h2>
              <p className="mt-5 text-lg text-sand-100/85">{description}</p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <BookingButton size="lg" label="Book a free assessment" />
                <Button
                  href={`tel:${locations[0].phoneTel}`}
                  variant="secondary"
                  size="lg"
                  className="!bg-sand-50 !text-teal-900 hover:!bg-white"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  Call {locations[0].phone}
                </Button>
              </div>
              <p className="mt-6 text-sm text-sand-100/70">
                Buderim {locations[0].phone} · Caloundra {locations[1].phone}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
