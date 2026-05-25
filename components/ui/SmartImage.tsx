"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/cn";

// Local-first image with graceful fallback. If the file is missing (e.g. before
// running scripts/download-images.mjs), it shows an on-brand placeholder instead
// of a broken-image icon.
type Props = {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  unoptimized?: boolean;
  className?: string;
};

export function SmartImage({
  src,
  alt,
  fill,
  width,
  height,
  sizes,
  priority = false,
  unoptimized = true,
  className,
}: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-teal-700 to-teal-900",
          fill ? "absolute inset-0 h-full w-full" : "h-full w-full",
        )}
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="h-10 w-10 text-sand-50/55" strokeWidth={1.25} aria-hidden />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      priority={priority}
      unoptimized={unoptimized}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
