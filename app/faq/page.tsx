import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { Accordion } from "@/components/ui/Accordion";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd, faqSchema, breadcrumbSchema } from "@/lib/schema";
import { generalFaqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about dentures on the Sunshine Coast — referrals, costs, comfort, repairs, how long dentures last, what a dental prosthetist does, and more.",
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  return (
    <>
      <JsonLd data={faqSchema(generalFaqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "FAQ", path: "/faq" }])} />
      <PageHero
        eyebrow="Questions"
        title="Frequently asked questions."
        description="Everything new patients usually want to know. Can't find your answer? Call us — we're happy to help."
        crumbs={[{ name: "FAQ", path: "/faq" }]}
      />

      <Section>
        <Container size="narrow">
          <div className="rounded-2xl border border-teal-900/10 bg-sand-50 px-7 shadow-soft sm:px-9">
            <Accordion items={generalFaqs} />
          </div>
        </Container>
      </Section>

      <FinalCTA />
    </>
  );
}
