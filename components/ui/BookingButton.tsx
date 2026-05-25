import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/data";

export function BookingButton({
  variant = "primary",
  size = "md",
  label = "Book online",
  className,
}: {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}) {
  return (
    <Button
      href={site.bookingUrl}
      external
      variant={variant}
      size={size}
      className={className}
      aria-label={`${label} — opens in a new tab`}
    >
      <Calendar className="h-4 w-4" aria-hidden />
      {label}
    </Button>
  );
}
