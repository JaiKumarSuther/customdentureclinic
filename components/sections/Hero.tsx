"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Phone, ShieldCheck, Star, Smile } from "lucide-react";
import { Container } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { BookingButton } from "@/components/ui/BookingButton";
import { locations, site, heroSlides } from "@/lib/data";

export function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(
      () => setIndex((i) => (i + 1) % heroSlides.length),
      5000,
    );
    return () => clearInterval(t);
  }, [reduce]);

  const slide = heroSlides[index];

  return (
    <section className="relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-28">
      {/* Atmospheric background */}
      <div className="pointer-events-none absolute inset-0 -z-10 paper-grain">
        <div className="absolute -top-32 -right-24 h-[680px] w-[680px] rounded-full bg-coral-100/50 blur-3xl motion-safe:animate-drift" />
        <div className="absolute top-1/3 -left-40 h-[560px] w-[560px] rounded-full bg-teal-200/40 blur-3xl motion-safe:animate-drift-slow" />
        <div className="absolute -bottom-40 right-1/4 h-[420px] w-[420px] rounded-full bg-sand-300/40 blur-3xl motion-safe:animate-drift" />
      </div>

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Copy */}
          <div className="lg:col-span-6">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-700/15 bg-sand-50/80 px-4 py-1.5 text-xs font-medium uppercase tracking-eyebrow text-teal-700 backdrop-blur">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                AHPRA-registered · Family-owned since {site.established}
              </div>
            </motion.div>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 0.61, 0.36, 1] }}
              className="mt-7 font-display text-[2.7rem] leading-[1.03] tracking-tight text-teal-900 sm:text-5xl md:text-6xl lg:text-[4.1rem]"
            >
              Your smile,
              <br />
              <span className="italic text-teal-700">our mission.</span>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 0.61, 0.36, 1] }}
              className="mt-7 max-w-xl text-lg text-ink-700 lg:text-xl"
            >
              Quality custom dentures, made on the Sunshine Coast since 2015 by
              brothers Andre &amp; Pierre. Two clinics, an in-house digital lab,
              and the only SEMCD-certified prosthetists in the region.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 0.61, 0.36, 1] }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <BookingButton size="lg" label="Book a free assessment" />
              <Button
                href={`tel:${locations[0].phoneTel}`}
                variant="outline"
                size="lg"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Call Buderim {locations[0].phone}
              </Button>
            </motion.div>

            {/* Trust row: Google reviews + quick stats */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 0.61, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <div className="inline-flex items-center gap-3 rounded-2xl border border-teal-900/10 bg-sand-50 px-5 py-3 shadow-soft">
                <GoogleG />
                <div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-coral-400 text-coral-400" aria-hidden />
                    ))}
                  </div>
                  <p className="mt-0.5 text-xs text-ink-600">
                    Loved by patients across the Coast
                  </p>
                </div>
              </div>
              <div className="h-10 w-px bg-teal-900/10" aria-hidden />
              <div className="flex gap-6">
                <div>
                  <div className="font-display text-2xl text-teal-800">50+</div>
                  <div className="text-xs text-ink-600">Years combined</div>
                </div>
                <div>
                  <div className="font-display text-2xl text-teal-800">2</div>
                  <div className="text-xs text-ink-600">Coast clinics</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Slideshow */}
          <div className="lg:col-span-6">
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 0.61, 0.36, 1] }}
              className="relative"
            >
              {/* decorative frame accents */}
              <div className="absolute -top-5 -right-5 hidden h-28 w-28 rounded-full bg-coral-200/60 blur-2xl sm:block" />
              <div className="absolute -bottom-4 -left-4 hidden h-24 w-24 rounded-3xl border-2 border-coral-300/40 sm:block" aria-hidden />

              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-teal-800 shadow-lift sm:aspect-[4/3.4]">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={index}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
                    transition={{ duration: reduce ? 0 : 1.1, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    {failed[index] ? (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-teal-700 to-teal-900">
                        <Smile className="h-16 w-16 text-white/80" strokeWidth={1.25} aria-hidden />
                      </div>
                    ) : (
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        unoptimized
                        sizes="(min-width: 1024px) 46vw, 92vw"
                        className="object-cover"
                        style={{ objectPosition: slide.position ?? "center" }}
                        priority={index === 0}
                        onError={() => setFailed((f) => ({ ...f, [index]: true }))}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-b from-teal-900/55 via-transparent to-teal-900/30" aria-hidden />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`cap-${index}`}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.5 }}
                    className="absolute left-6 top-6 right-20"
                  >
                    <p className="font-display text-2xl text-sand-50 drop-shadow sm:text-3xl">{slide.caption}</p>
                    <p className="mt-0.5 text-sm text-sand-100/90 drop-shadow">{slide.sub}</p>
                  </motion.div>
                </AnimatePresence>

                {/* progress dots */}
                <div className="absolute right-6 top-6 flex gap-2">
                  {heroSlides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIndex(i)}
                      aria-label={`Show slide ${i + 1}`}
                      aria-current={i === index}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === index ? "w-7 bg-sand-50" : "w-2 bg-sand-50/50 hover:bg-sand-50/80"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Floating SEMCD card */}
              <div className="absolute -bottom-8 -left-10 hidden w-[60%] max-w-[300px] rounded-2xl bg-sand-50/95 p-5 shadow-lift backdrop-blur-sm lg:block">
                <div className="text-xs font-semibold uppercase tracking-eyebrow text-coral-600">
                  Rare on the coast
                </div>
                <p className="mt-2 font-display text-lg leading-snug text-teal-900">
                  Only SEMCD-certified prosthetists on the Sunshine Coast.
                </p>
                <Button
                  href="/services/suction-dentures"
                  variant="ghost"
                  size="sm"
                  className="mt-2 -ml-3"
                >
                  Learn about SEMCD
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function GoogleG() {
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center" aria-hidden>
      <svg viewBox="0 0 48 48" className="h-7 w-7">
        <path fill="#4285F4" d="M45 24c0-1.6-.1-3.1-.4-4.6H24v9.3h11.8c-.5 2.8-2.1 5.1-4.4 6.7v5.5h7.1C42.7 37 45 31 45 24z" />
        <path fill="#34A853" d="M24 46c6 0 11-2 14.6-5.4l-7.1-5.5c-2 1.3-4.5 2.1-7.5 2.1-5.8 0-10.6-3.9-12.4-9.1H4.3v5.7C7.9 41.1 15.4 46 24 46z" />
        <path fill="#FBBC05" d="M11.6 28.1c-.5-1.3-.7-2.7-.7-4.1s.3-2.8.7-4.1v-5.7H4.3C2.8 17.1 2 20.4 2 24s.8 6.9 2.3 9.8l7.3-5.7z" />
        <path fill="#EA4335" d="M24 10.7c3.3 0 6.2 1.1 8.5 3.3l6.3-6.3C35 4.1 30 2 24 2 15.4 2 7.9 6.9 4.3 14.2l7.3 5.7c1.8-5.2 6.6-9.2 12.4-9.2z" />
      </svg>
    </span>
  );
}