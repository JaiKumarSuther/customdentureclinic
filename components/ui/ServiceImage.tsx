"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Smile,
  Cpu,
  Magnet,
  RefreshCw,
  Wrench,
  Zap,
  Shield,
  Copy,
  Anchor,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";

// Per-service fallback: branded gradient + icon, used only if the photo fails to load.
const fallbacks: Record<string, { from: string; to: string; Icon: LucideIcon }> = {
  dentures: { from: "from-teal-700", to: "to-teal-900", Icon: Smile },
  "digital-dentures": { from: "from-teal-600", to: "to-teal-800", Icon: Cpu },
  "suction-dentures": { from: "from-teal-800", to: "to-teal-900", Icon: Magnet },
  "denture-reline": { from: "from-coral-400", to: "to-coral-600", Icon: RefreshCw },
  "emergency-repair": { from: "from-coral-500", to: "to-coral-700", Icon: Wrench },
  "immediate-dentures": { from: "from-teal-600", to: "to-teal-800", Icon: Zap },
  mouthguards: { from: "from-coral-400", to: "to-teal-700", Icon: Shield },
  "copy-dentures": { from: "from-sand-500", to: "to-teal-700", Icon: Copy },
  overdentures: { from: "from-teal-700", to: "to-teal-900", Icon: Anchor },
};

export function ServiceImage({
  slug,
  src,
  alt,
  sizes,
  priority = false,
}: {
  slug: string;
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const fb = fallbacks[slug] ?? {
    from: "from-teal-700",
    to: "to-teal-900",
    Icon: Smile,
  };
  const FallbackIcon = fb.Icon;

  if (failed) {
    return (
      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center bg-gradient-to-br",
          fb.from,
          fb.to,
        )}
        aria-label={alt}
        role="img"
      >
        {/* subtle pattern */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 70% 70%, white 1px, transparent 1px)",
            backgroundSize: "28px 28px, 36px 36px",
          }}
          aria-hidden
        />
        <FallbackIcon
          className="h-14 w-14 text-white/85"
          strokeWidth={1.25}
          aria-hidden
        />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className="object-cover transition-transform duration-500 ease-gentle group-hover:scale-[1.04]"
    />
  );
}
