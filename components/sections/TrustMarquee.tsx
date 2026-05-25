import { associations } from "@/lib/data";
import { Container } from "@/components/ui/Layout";

export function TrustMarquee() {
  // Duplicate so the marquee loops seamlessly
  const items = [...associations, ...associations, ...associations];
  return (
    <section className="border-y border-teal-900/10 bg-sand-50/60 py-10">
      <Container>
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-eyebrow text-teal-700">
          Registered · Certified · Trusted
        </p>
        <div className="relative overflow-hidden marquee-mask">
          <div className="flex w-max animate-marquee items-center gap-12 py-2">
            {items.map((a, i) => (
              <div
                key={`${a.abbr}-${i}`}
                className="flex shrink-0 items-center gap-3 rounded-full border border-teal-900/10 bg-sand-50 px-5 py-2 shadow-soft"
              >
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-700/8 font-display text-[11px] font-semibold text-teal-700"
                  aria-hidden
                >
                  {a.abbr.slice(0, 2)}
                </span>
                <span className="text-sm font-semibold tracking-wide text-teal-900">
                  {a.abbr}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
