import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Layout";
import { Eyebrow } from "@/components/ui/Heading";
import { cn } from "@/lib/cn";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-ink-600">
        <li>
          <Link href="/" className="hover:text-teal-700">
            Home
          </Link>
        </li>
        {crumbs.map((c, i) => (
          <li key={c.path} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-ink-400" aria-hidden />
            {i === crumbs.length - 1 ? (
              <span aria-current="page" className="text-teal-800">
                {c.name}
              </span>
            ) : (
              <Link href={c.path} className="hover:text-teal-700">
                {c.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  align = "left",
  tone = "default",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  align?: "left" | "center";
  tone?: "default" | "teal";
}) {
  const isTeal = tone === "teal";
  return (
    <section
      className={cn(
        "relative overflow-hidden",
        isTeal ? "bg-teal-900 text-sand-50" : "bg-sand-100",
      )}
    >
      {isTeal && (
        <>
          <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-coral-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-teal-700/40 blur-3xl" />
        </>
      )}
      {!isTeal && (
        <div className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-coral-100/50 blur-3xl" />
      )}
      <Container className="relative py-14 sm:py-20">
        {crumbs && (
          <div className={cn(isTeal && "[&_*]:text-sand-100/80 [&_a:hover]:text-sand-50")}>
            <Breadcrumbs crumbs={crumbs} />
          </div>
        )}
        <div
          className={cn(
            "mt-6 max-w-3xl space-y-5",
            align === "center" && "mx-auto text-center",
          )}
        >
          {eyebrow && (
            <Eyebrow tone={isTeal ? "light" : "teal"}>{eyebrow}</Eyebrow>
          )}
          <h1
            className={cn(
              "font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-[3.5rem]",
              isTeal ? "text-sand-50" : "text-teal-900",
            )}
          >
            {title}
          </h1>
          {description && (
            <p
              className={cn(
                "text-lg",
                isTeal ? "text-sand-100/85" : "text-ink-700",
              )}
            >
              {description}
            </p>
          )}
          {children && <div className="pt-2">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
