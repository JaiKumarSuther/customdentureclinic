"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, Phone, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { navLinks, locations } from "@/lib/data";
import { BookingButton } from "@/components/ui/BookingButton";

export function SiteHeader() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Top contact strip */}
      <div className="hidden border-b border-teal-900/10 bg-teal-900 text-sand-50 lg:block">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-8 py-2 text-sm">
          <p className="text-sand-100/85">
            Two clinics on the Sunshine Coast — Buderim · Caloundra
          </p>
          <div className="flex items-center gap-5 text-sand-50">
            {locations.map((loc) => (
              <a
                key={loc.slug}
                href={`tel:${loc.phoneTel}`}
                className="flex items-center gap-2 transition-colors hover:text-coral-400"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden />
                <span>
                  {loc.suburb}{" "}
                  <span className="font-semibold">{loc.phone}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 transition-all duration-300 ease-gentle",
          scrolled
            ? "border-b border-teal-900/10 bg-sand-50/90 backdrop-blur-md shadow-sm"
            : "bg-sand-50/70 backdrop-blur",
        )}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="Custom Denture Clinic — home"
          >
            <Image
              src="/logo.png"
              alt="Custom Denture Clinic"
              width={1535}
              height={455}
              priority
              className="h-11 w-auto sm:h-12"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {navLinks.map((link) => {
              if (link.children) {
                return (
                  <div
                    key={link.href}
                    className="group relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-ink-800 transition-colors hover:text-teal-700"
                    >
                      {link.label}
                      <ChevronDown
                        className="h-3.5 w-3.5 transition-transform group-hover:rotate-180"
                        aria-hidden
                      />
                    </Link>
                    {servicesOpen && (
                      <div
                        role="menu"
                        className="absolute left-0 top-full w-72 pt-3"
                      >
                        <div className="rounded-2xl border border-teal-900/10 bg-sand-50 p-2 shadow-lift">
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block rounded-xl px-4 py-2.5 text-sm text-ink-800 transition-colors hover:bg-teal-700/5 hover:text-teal-700"
                              role="menuitem"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-3 py-2 text-sm font-medium text-ink-800 transition-colors hover:text-teal-700"
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${locations[0].phoneTel}`}
              className="hidden h-11 items-center gap-2 rounded-full border border-teal-700/30 px-4 text-sm font-medium text-teal-800 transition-all hover:bg-teal-700 hover:text-sand-50 lg:flex"
              aria-label={`Call ${locations[0].suburb}`}
            >
              <Phone className="h-4 w-4" aria-hidden />
              <span>{locations[0].phone}</span>
            </a>
            <BookingButton size="sm" className="hidden lg:inline-flex" />
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-teal-900/15 text-teal-800 transition-colors hover:bg-teal-700/5 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 bg-teal-900/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={reduce ? { x: 0, opacity: 0 } : { x: "100%" }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { x: "100%" }}
              transition={{ type: "tween", duration: 0.34, ease: [0.22, 0.61, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-sand-50 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-teal-900/10 px-5 py-4">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3"
                >
                  <Image
                    src="/logo.png"
                    alt="Custom Denture Clinic"
                    width={1535}
                    height={455}
                    className="h-10 w-auto"
                  />
                </Link>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-teal-800 transition-colors hover:bg-teal-700/5"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>
              <nav
                className="flex-1 overflow-y-auto px-5 py-6"
                aria-label="Mobile main"
              >
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={reduce ? false : { opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduce ? 0 : 0.12 + i * 0.05, duration: 0.3 }}
                    className="border-b border-teal-900/5"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-4 text-lg font-medium text-teal-900"
                    >
                      {link.label}
                    </Link>
                    {link.children && (
                      <div className="space-y-1 pb-3 pl-3">
                        {link.children.map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            onClick={() => setOpen(false)}
                            className="block rounded-md py-2 pl-3 text-sm text-ink-700 hover:bg-teal-700/5 hover:text-teal-700"
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </nav>
              <div className="space-y-2 border-t border-teal-900/10 bg-sand-100/60 p-5">
                {locations.map((loc) => (
                  <a
                    key={loc.slug}
                    href={`tel:${loc.phoneTel}`}
                    className="flex items-center justify-between rounded-xl bg-sand-50 px-4 py-3 text-sm font-medium text-teal-800 shadow-soft"
                  >
                    <span>Call {loc.suburb}</span>
                    <span className="font-semibold">{loc.phone}</span>
                  </a>
                ))}
                <BookingButton size="md" className="w-full" />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
