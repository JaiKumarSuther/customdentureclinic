import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog — Denture Tips & Advice",
  description:
    "Expert articles on denture care, cleaning, fit and the latest techniques from the Custom Denture Clinic team on the Sunshine Coast.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Blog", path: "/blog" }])} />
      <PageHero
        eyebrow="From the experts"
        title="Denture tips & advice."
        description="Practical, expert-written articles on caring for your dentures and understanding your options. The posts below link to the current live blog and will be migrated into this redesign."
        crumbs={[{ name: "Blog", path: "/blog" }]}
      />

      <Section>
        <Container>
          {/* Placeholder index — links out to existing live blog until migration. */}
          <div className="mb-10 rounded-xl border border-coral-200 bg-coral-50 px-5 py-4 text-sm text-coral-700">
            <span className="font-semibold">Migration note.</span> These cards
            link to the existing live blog posts. In the full build, posts would
            be migrated to <code className="font-mono">/blog/[slug]</code> with
            Article schema and inline booking CTAs.
          </div>

          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, idx) => (
              <li key={post.url}>
                <Reveal delay={Math.min(idx * 0.04, 0.4)}>
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-2xl border border-teal-900/10 bg-sand-50 p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                      {post.date}
                    </span>
                    <h2 className="mt-3 flex-1 font-display text-lg leading-snug text-teal-900">
                      {post.title}
                    </h2>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 transition-all group-hover:gap-2.5 group-hover:text-coral-600">
                      Read on current blog
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <FinalCTA />
    </>
  );
}
