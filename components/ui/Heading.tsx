import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  className,
  tone = "teal",
}: {
  children: ReactNode;
  className?: string;
  tone?: "teal" | "coral" | "light";
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-eyebrow",
        tone === "teal" && "text-teal-700",
        tone === "coral" && "text-coral-600",
        tone === "light" && "text-sand-200",
        className,
      )}
    >
      <span
        className={cn(
          "inline-block h-px w-8",
          tone === "teal" && "bg-teal-700",
          tone === "coral" && "bg-coral-600",
          tone === "light" && "bg-sand-200",
        )}
        aria-hidden
      />
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  variant = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl space-y-5",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <Eyebrow tone={variant === "light" ? "light" : "teal"}>{eyebrow}</Eyebrow>
      )}
      <h2
        className={cn(
          "font-display text-3xl leading-[1.1] tracking-tight sm:text-4xl md:text-[2.75rem]",
          variant === "dark" ? "text-teal-900" : "text-sand-50",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-lg",
            variant === "dark" ? "text-ink-700" : "text-sand-100/80",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
