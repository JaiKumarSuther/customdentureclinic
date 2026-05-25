import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

export type Testimonial = {
  quote: string;
  name: string;
  location: string;
  rating: number;
};

export function TestimonialCard({
  testimonial,
  className,
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "relative flex h-full flex-col rounded-2xl border border-teal-900/10 bg-sand-50 p-7 shadow-soft",
        className,
      )}
    >
      <span
        className="absolute right-6 top-5 rounded-full bg-coral-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-coral-700"
        aria-hidden
      >
        Placeholder
      </span>
      <div className="flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-4 w-4",
              i < testimonial.rating
                ? "fill-coral-400 text-coral-400"
                : "text-ink-400",
            )}
            aria-hidden
          />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-700">
        {testimonial.quote}
      </blockquote>
      <figcaption className="mt-6 border-t border-teal-900/10 pt-4 text-sm">
        <span className="font-semibold text-teal-900">{testimonial.name}</span>
        <span className="text-ink-600"> · {testimonial.location}</span>
      </figcaption>
    </figure>
  );
}
