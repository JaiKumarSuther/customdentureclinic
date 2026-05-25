"use client";

import { useState, useCallback, useEffect } from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { Container, Section } from "@/components/ui/Layout";
import { SectionHeading } from "@/components/ui/Heading";
import { galleryImages } from "@/lib/data";

export function GallerySection() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const prev = useCallback(
    () => setOpen((i) => (i === null ? i : (i - 1 + galleryImages.length) % galleryImages.length)),
    [],
  );
  const next = useCallback(
    () => setOpen((i) => (i === null ? i : (i + 1) % galleryImages.length)),
    [],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, close, prev, next]);

  return (
    <Section className="bg-sand-100">
      <Container>
        <SectionHeading
          eyebrow="Our gallery"
          title="Inside the clinic & lab."
          description="A look at our Sunshine Coast clinics, our in-house lab, and the craftsmanship behind every denture."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {galleryImages.map((img, idx) => (
            <motion.button
              key={img.src}
              type="button"
              onClick={() => setOpen(idx)}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: Math.min((idx % 4) * 0.06, 0.24),
                ease: [0.22, 0.61, 0.36, 1],
              }}
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-teal-100 shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
              aria-label={`View ${img.alt}`}
            >
              <SmartImage
                src={img.src}
                alt={img.alt}
                fill
                unoptimized
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 ease-gentle group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-teal-900/0 transition-colors duration-300 group-hover:bg-teal-900/35">
                <ZoomIn className="h-7 w-7 text-sand-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
              </span>
            </motion.button>
          ))}
        </div>
      </Container>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-teal-900/90 p-4 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-sand-50/10 text-sand-50 transition-colors hover:bg-sand-50/20"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous"
              className="absolute left-3 flex h-12 w-12 items-center justify-center rounded-full bg-sand-50/10 text-sand-50 transition-colors hover:bg-sand-50/20 sm:left-8"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden />
            </button>
            <motion.div
              key={open}
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative flex max-h-[85vh] max-w-[90vw] items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <SmartImage
                src={galleryImages[open].src}
                alt={galleryImages[open].alt}
                width={800}
                height={1032}
                unoptimized
                className="max-h-[85vh] w-auto rounded-2xl object-contain"
              />
            </motion.div>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next"
              className="absolute right-3 flex h-12 w-12 items-center justify-center rounded-full bg-sand-50/10 text-sand-50 transition-colors hover:bg-sand-50/20 sm:right-8"
            >
              <ChevronRight className="h-6 w-6" aria-hidden />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
