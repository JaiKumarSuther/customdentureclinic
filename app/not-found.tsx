import Link from "next/link";
import { Container, Section } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Section spacing="xl">
      <Container size="narrow">
        <div className="text-center">
          <p className="font-display text-7xl text-coral-400">404</p>
          <h1 className="mt-4 font-display text-3xl text-teal-900 sm:text-4xl">
            We couldn&apos;t find that page.
          </h1>
          <p className="mt-4 text-lg text-ink-700">
            The page may have moved. Let&apos;s get you back to a helpful spot.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/">Back to home</Button>
            <Button href="/services" variant="outline">
              View services
            </Button>
          </div>
          <p className="mt-8 text-sm text-ink-600">
            Or jump to{" "}
            <Link href="/contact" className="text-teal-700 underline-offset-2 hover:underline">
              contact
            </Link>{" "}
            ·{" "}
            <Link href="/faq" className="text-teal-700 underline-offset-2 hover:underline">
              FAQ
            </Link>{" "}
            ·{" "}
            <Link href="/locations" className="text-teal-700 underline-offset-2 hover:underline">
              locations
            </Link>
          </p>
        </div>
      </Container>
    </Section>
  );
}
