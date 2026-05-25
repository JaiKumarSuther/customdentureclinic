import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Heading";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion";

export function FAQSection({
  items,
  eyebrow = "Questions",
  title = "Frequently asked questions",
  description,
}: {
  items: AccordionItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <Section className="bg-sand-100">
      <Container size="narrow">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          align="center"
        />
        <div className="mt-10 rounded-2xl border border-teal-900/10 bg-sand-50 px-7 shadow-soft sm:px-9">
          <Accordion items={items} />
        </div>
      </Container>
    </Section>
  );
}
