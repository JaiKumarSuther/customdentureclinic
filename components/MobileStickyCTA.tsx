import { Phone, Calendar } from "lucide-react";
import { locations, site } from "@/lib/data";

export function MobileStickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden">
      <div className="border-t border-teal-900/10 bg-sand-50/95 backdrop-blur-md shadow-[0_-8px_24px_rgba(15,76,92,0.08)]">
        <div className="grid grid-cols-2 gap-2 p-3">
          <a
            href={`tel:${locations[0].phoneTel}`}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-teal-700 text-sand-50 font-medium text-sm"
            aria-label={`Call ${locations[0].suburb}`}
          >
            <Phone className="h-4 w-4" aria-hidden />
            Call us
          </a>
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-coral-400 text-teal-900 font-medium text-sm"
            aria-label="Book online — opens in a new tab"
          >
            <Calendar className="h-4 w-4" aria-hidden />
            Book online
          </a>
        </div>
      </div>
    </div>
  );
}
