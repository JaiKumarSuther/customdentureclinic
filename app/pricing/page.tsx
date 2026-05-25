import type { Metadata } from "next";
import { Check, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { BookingButton } from "@/components/ui/BookingButton";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { paymentMethods } from "@/lib/data";

export const metadata: Metadata = {
  title: "Payment & Insurance — Free Assessment",
  description:
    "Free assessment with a no-obligation quote. We accept HICAPS, ZipPay, DVA, Sunshine Coast Oral Health vouchers, cash, EFTPOS and most cards. Payment plans available.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Pricing", path: "/pricing" }])} />
      <PageHero
        eyebrow="Payment & insurance"
        title={
          <>
            Free assessment,
            <br className="hidden sm:block" /> no-obligation quote.
          </>
        }
        description="Dentures are a personal investment, and every mouth is different — so rather than a one-size price list, we give you an honest, itemised quote at your free assessment. No surprises, no pressure."
        crumbs={[{ name: "Pricing", path: "/pricing" }]}
      >
        <BookingButton size="lg" label="Book your free assessment" />
      </PageHero>

      {/* Free assessment highlight */}
      <Section>
        <Container size="narrow">
          <Reveal>
            <div className="rounded-3xl border border-teal-900/10 bg-teal-900 p-8 text-sand-50 shadow-lift sm:p-10">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-7 w-7 text-coral-300" aria-hidden />
                <h2 className="font-display text-2xl text-sand-50">
                  Every assessment is free
                </h2>
              </div>
              <p className="mt-4 text-lg leading-relaxed text-sand-100/85">
                Sit down with an AHPRA-registered prosthetist, talk through your
                options, and leave with a clear written quote. There&apos;s no
                obligation and no referral needed — just call or book online.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Payment methods */}
      <Section spacing="md" className="bg-sand-100">
        <Container>
          <SectionHeading
            eyebrow="Ways to pay"
            title="Flexible, fund-friendly payment."
            description="Payment is due on the day your denture is issued. We make it as easy as possible."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {paymentMethods.map((m, idx) => (
              <li key={m.name}>
                <Reveal delay={Math.min(idx * 0.05, 0.3)}>
                  <div className="h-full rounded-2xl border border-teal-900/10 bg-sand-50 p-6 shadow-soft">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700/10 text-teal-700">
                      <Check className="h-5 w-5" aria-hidden />
                    </div>
                    <h3 className="mt-4 font-display text-lg text-teal-900">
                      {m.name}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink-700">
                      {m.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Explainers */}
      <Section>
        <Container size="narrow">
          <div className="space-y-8">
            <Explainer title="HICAPS — instant health-fund claims">
              We process most major private health-fund claims directly in the
              clinic via HICAPS, so you only pay the gap on the day. Bring your
              health-fund card to your appointment.
            </Explainer>
            <Explainer title="DVA — Department of Veterans' Affairs">
              We&apos;re a registered DVA provider. Eligible veterans can have
              denture treatment processed through their DVA entitlements — ask our
              reception team how it works for you.
            </Explainer>
            <Explainer title="Sunshine Coast Oral Health vouchers">
              We accept government vouchers issued through the Sunshine Coast Oral
              Health scheme. Bring your voucher to your assessment and we&apos;ll
              guide you through it.
            </Explainer>
            <Explainer title="ZipPay payment plans">
              Spread the cost with a ZipPay buy-now-pay-later plan.{" "}
              <span className="rounded bg-coral-100 px-1.5 py-0.5 text-sm font-semibold text-coral-700">
                PLACEHOLDER — client to confirm exact instalment amounts, terms
                and any fees.
              </span>{" "}
              Our team can walk you through current options at your appointment.
            </Explainer>
          </div>

          <p className="mt-10 rounded-xl bg-sand-100 px-5 py-4 text-sm text-ink-600">
            <span className="font-semibold text-ink-800">A note on prices:</span>{" "}
            We don&apos;t publish a fixed price list because the right denture
            depends on your specific needs. Your free assessment includes a clear,
            written, no-obligation quote.
          </p>
        </Container>
      </Section>

      <FinalCTA
        title="Book your free, no-obligation assessment"
        description="Get a clear written quote from an AHPRA-registered prosthetist. No referral needed."
      />
    </>
  );
}

function Explainer({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <div className="rounded-2xl border border-teal-900/10 bg-sand-50 p-7 shadow-soft">
        <h3 className="font-display text-xl text-teal-900">{title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-700">
          {children}
        </p>
      </div>
    </Reveal>
  );
}
