"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { HiArrowRight, HiPlay } from "react-icons/hi2";
import { CountUp } from "@/components/shared/CountUp";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { pic } from "@/lib/images";

type Slide = {
  seed: string;
  caption: string;
};

const SLIDES: Slide[] = [
  { seed: "imgmedya-hero-set-cinema-2026", caption: "Reklam Filmi · NUVA" },
  { seed: "imgmedya-hero-set-bosch-2025", caption: "Tanıtım Filmi · BOSCH" },
  { seed: "imgmedya-hero-set-event-2025", caption: "Organizasyon · Istanbul Tech Week" },
  { seed: "imgmedya-hero-set-portrait-2025", caption: "Röportaj · Söyleşi" },
];

const SLIDE_MS = 6000;

export function Hero() {
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mql.matches);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % SLIDES.length);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [reduced]);

  const slide = SLIDES[active];

  return (
    <section className="relative -mt-20 flex min-h-[100svh] w-full flex-col overflow-hidden">
      {/* Background slideshow */}
      <AnimatePresence>
        <motion.div
          key={slide.seed}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.4, ease: "easeInOut" },
            scale: { duration: 8, ease: "linear" },
          }}
          className="absolute inset-0"
        >
          <Image
            src={pic(slide.seed, 2400, 1600)}
            alt=""
            fill
            priority={active === 0}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Cinematic gradients — navy ile zenginleştirilmiş */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
      <div
        className="absolute inset-0 mix-blend-overlay"
        style={{
          background:
            "radial-gradient(ellipse at 75% 35%, rgba(77,99,216,0.22), transparent 55%)",
        }}
      />

      {/* Top notification bar */}
      <div className="absolute inset-x-0 top-20 z-10 border-b border-white/10 bg-background/30 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3 text-[11px] uppercase tracking-[0.25em] text-white/70 lg:px-10">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Stüdyo açık · 2026 takvim doluyor
          </span>
          <span className="hidden font-mono md:block">
            ist · {new Date().toLocaleDateString("tr-TR")}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pb-12 pt-36 lg:px-10 lg:pb-16">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/20 bg-background/40 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-white/85 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-light" />
          İnovatif Marka Geliştirme
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl"
        >
          Markanızı <span className="italic shimmer-text">inşa</span> ediyor,
          <br />
          sinematik diliyle
          <br />
          anlatıyoruz.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
        >
          Marka stratejisi, konsept geliştirme ve sinema kalitesinde yapım.
          Brief&apos;inizden yayına — markanızı uçtan uca büyüten yapım partneri.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <MagneticButton
            href="/teklif-al"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-accent-foreground"
          >
            Projenize Başlayalım
            <HiArrowRight className="transition-transform group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton
            href="/portfoy"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-background/30 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-background/50"
          >
            <HiPlay className="text-accent" />
            Portföyü İzle
          </MagneticButton>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-end gap-x-10 gap-y-6 border-t border-white/15 pt-6"
        >
          <Stat to={180} suffix="+" label="Tamamlanan Proje" />
          <Stat to={60} suffix="+" label="Marka İş Birliği" />
          <Stat to={12} label="Yıllık Deneyim" />
        </motion.div>

        {/* Bottom row: slide indicators + caption + scroll hint */}
        <div className="mt-8 flex items-center justify-between gap-6 text-white/60">
          <div className="flex items-center gap-3">
            {SLIDES.map((s, i) => (
              <button
                key={s.seed}
                onClick={() => setActive(i)}
                aria-label={`Sahne ${i + 1}`}
                className={`h-[2px] transition-all ${
                  i === active
                    ? "w-10 bg-accent"
                    : "w-5 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
            <AnimatePresence mode="wait">
              <motion.span
                key={slide.seed}
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="ml-2 hidden text-[11px] uppercase tracking-[0.25em] text-white/65 md:inline"
              >
                {slide.caption}
              </motion.span>
            </AnimatePresence>
          </div>

          <a
            href="#showreel"
            className="hidden items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-white/55 transition-colors hover:text-white md:flex"
          >
            <span className="inline-block h-3 w-px bg-white/40" />
            Kaydır
          </a>
        </div>
      </div>
    </section>
  );
}

function Stat({
  to,
  suffix = "",
  label,
}: {
  to: number;
  suffix?: string;
  label: string;
}) {
  return (
    <div>
      <div className="font-display text-3xl font-semibold text-white md:text-4xl">
        <CountUp to={to} suffix={suffix} />
      </div>
      <div className="mt-1 text-xs text-white/60">{label}</div>
    </div>
  );
}
