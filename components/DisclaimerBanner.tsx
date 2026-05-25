"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

export function DisclaimerBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const dismissed =
        typeof window !== "undefined" &&
        window.localStorage.getItem("cdc-disclaimer-dismissed");
      if (!dismissed) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  if (!open) return null;

  return (
    <div className="bg-sand-300/60 text-ink-800">
      <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-5 py-2.5 text-[13px] leading-snug sm:px-8">
        <p className="flex-1">
          <span className="font-semibold">Concept redesign.</span> This is an
          unofficial concept by Jai Kumar. Not affiliated with or endorsed by
          Custom Denture Clinic. The official site is{" "}
          <a
            href="https://customdentureclinic.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-teal-700/40 underline-offset-2 hover:decoration-teal-700"
          >
            customdentureclinic.com
          </a>
          .
        </p>
        <button
          type="button"
          aria-label="Dismiss disclaimer"
          onClick={() => {
            try {
              window.localStorage.setItem("cdc-disclaimer-dismissed", "1");
            } catch {
              /* noop */
            }
            setOpen(false);
          }}
          className="shrink-0 rounded-full p-1.5 transition-colors hover:bg-teal-900/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
