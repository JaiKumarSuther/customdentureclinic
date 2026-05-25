import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({
  children,
  className,
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        size === "default" && "max-w-[1240px]",
        size === "wide" && "max-w-[1440px]",
        size === "narrow" && "max-w-[860px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

type SectionProps = HTMLAttributes<HTMLElement> & {
  spacing?: "sm" | "md" | "lg" | "xl";
};

export function Section({
  children,
  className,
  spacing = "lg",
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative",
        spacing === "sm" && "py-12 sm:py-16",
        spacing === "md" && "py-16 sm:py-20",
        spacing === "lg" && "py-20 sm:py-28",
        spacing === "xl" && "py-24 sm:py-36",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
