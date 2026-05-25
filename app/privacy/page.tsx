import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Custom Denture Clinic.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy."
        crumbs={[{ name: "Privacy", path: "/privacy" }]}
      />
      <Section>
        <Container size="narrow">
          <div className="rounded-xl border border-coral-200 bg-coral-50 px-5 py-4 text-sm text-coral-700">
            <span className="font-semibold">Placeholder content.</span> The
            client&apos;s existing privacy policy and terms will be migrated here.
            This concept redesign does not reproduce the original legal text.
          </div>
          <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-ink-700">
            <p>
              Custom Denture Clinic respects your privacy. Any personal
              information you provide — through our enquiry form, online booking,
              or in clinic — is used only to provide and improve your care.
            </p>
            <p>
              We do not sell your information. Health records are handled in line
              with Australian privacy law and AHPRA obligations.
            </p>
            <p>
              For any privacy question, email{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-teal-800 underline-offset-2 hover:underline"
              >
                {site.email}
              </a>
              .
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
