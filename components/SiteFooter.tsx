import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone, Clock } from "lucide-react";
import { locations, navLinks, site, associations } from "@/lib/data";
import { BookingButton } from "@/components/ui/BookingButton";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-teal-900 text-sand-100">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sand-200/30 to-transparent" />
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand block */}
          <div className="lg:col-span-4">
            <Link href="/" className="font-display text-2xl text-sand-50">
              {site.name}
            </Link>
            <p className="mt-4 max-w-sm text-sand-100/80">
              Family-owned, AHPRA-registered prosthetists building beautiful,
              comfortable dentures on the Sunshine Coast since {site.established}.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sand-100/20 transition-colors hover:bg-sand-100/10"
              >
                <Facebook className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sand-100/20 transition-colors hover:bg-sand-100/10"
              >
                <Instagram className="h-4 w-4" aria-hidden />
              </a>
            </div>
            <div className="mt-8">
              <BookingButton size="md" />
            </div>
          </div>

          {/* Locations */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-coral-300">
              Two convenient locations
            </h3>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              {locations.map((loc) => (
                <div key={loc.slug} className="space-y-2 text-[15px] leading-relaxed">
                  <div className="font-display text-lg text-sand-50">
                    {loc.suburb}
                  </div>
                  <div className="flex gap-2 text-sand-100/80">
                    <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden />
                    <span>{loc.address}</span>
                  </div>
                  <div className="flex gap-2 text-sand-100/80">
                    <Phone className="mt-1 h-4 w-4 shrink-0" aria-hidden />
                    <a
                      href={`tel:${loc.phoneTel}`}
                      className="hover:text-sand-50"
                    >
                      {loc.phone}
                    </a>
                  </div>
                  <div className="flex gap-2 text-sand-100/80">
                    <Clock className="mt-1 h-4 w-4 shrink-0" aria-hidden />
                    <span>{loc.hours.reception}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm text-sand-100/80">
              <Mail className="h-4 w-4" aria-hidden />
              <a
                href={`mailto:${site.email}`}
                className="hover:text-sand-50"
              >
                {site.email}
              </a>
            </div>
          </div>

          {/* Sitemap */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-coral-300">
              Sitemap
            </h3>
            <ul className="mt-5 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sand-100/85 hover:text-sand-50"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/gallery"
                  className="text-sand-100/85 hover:text-sand-50"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sand-100/85 hover:text-sand-50"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-sand-100/15 pt-8 text-xs text-sand-100/70">
          <span>Registered, certified, trusted —</span>
          {associations.map((a) => (
            <span key={a.abbr} className="font-semibold tracking-wide text-sand-100/90">
              {a.abbr}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-sand-100/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>
            Concept redesign by{" "}
            <span className="text-sand-100/80">Jai Kumar</span> — not affiliated
            with the official clinic.
          </p>
        </div>
      </div>
    </footer>
  );
}
