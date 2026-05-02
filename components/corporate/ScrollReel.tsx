"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HiArrowUpRight } from "react-icons/hi2";
import { pic } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger);

type Scene = {
  title: string;
  category: string;
  year: string;
  seed: string;
};

const SCENES: Scene[] = [
  { title: "NUVA Cosmetics", category: "Reklam Filmi", year: "2026", seed: "reel-nuva-cosmetics-2026" },
  { title: "BOSCH Türkiye", category: "Tanıtım Filmi", year: "2025", seed: "reel-bosch-tr-2025" },
  { title: "Istanbul Tech Week", category: "Organizasyon", year: "2025", seed: "reel-itw-2025" },
  { title: "Mahir Ünal · Söyleşi", category: "Röportaj", year: "2025", seed: "reel-mahir-portrait-2025" },
  { title: "Aselsan Lansman", category: "Organizasyon", year: "2024", seed: "reel-aselsan-launch-2024" },
  { title: "BIM Pazarlama", category: "Reklam Filmi", year: "2024", seed: "reel-bim-2024" },
];

export function ScrollReel() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const section = sectionRef.current;
        const track = trackRef.current;
        const strip = stripRef.current;
        if (!section || !track || !strip) return;

        const getDistance = () =>
          Math.max(0, strip.scrollWidth - window.innerWidth);

        const tween = gsap.to(strip, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getDistance() + window.innerHeight * 0.4}`,
            pin: track,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${self.progress})`;
              }
              if (counterRef.current) {
                const idx = Math.min(
                  SCENES.length,
                  Math.floor(self.progress * SCENES.length) + 1,
                );
                counterRef.current.textContent = String(idx).padStart(2, "0");
              }
            },
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-border bg-background"
      aria-label="Son işler — yatay film şeridi"
    >
      {/* Track: pinned wrapper on desktop, plain wrapper elsewhere */}
      <div
        ref={trackRef}
        className="relative flex h-auto w-full flex-col overflow-hidden lg:h-[100svh]"
      >
        {/* Atmospheric background label */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden select-none items-center justify-center lg:flex"
        >
          <span className="whitespace-nowrap font-display text-[18vw] font-semibold uppercase tracking-tight text-foreground/[0.035]">
            REEL · TRACK · REEL · TRACK
          </span>
        </div>

        {/* Header */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-6 pt-14 lg:px-10 lg:pt-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.35em] text-brand-light">
              <span className="h-px w-8 bg-brand-light/60" />
              Son İşler
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-4xl">
              Kamera kayıyor.{" "}
              <span className="text-muted-foreground">Hikâye akıyor.</span>
            </h2>
          </div>

          {/* Desktop HUD: counter + progress rail */}
          <div className="hidden flex-col items-end gap-3 lg:flex">
            <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
              <span ref={counterRef} className="font-display text-2xl font-semibold tabular-nums text-brand-light">
                01
              </span>
              <span className="ml-1 text-muted-foreground">/ {String(SCENES.length).padStart(2, "0")}</span>
            </div>
            <div className="h-px w-48 overflow-hidden bg-border">
              <div
                ref={progressRef}
                className="h-full origin-left bg-brand-light"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>
        </div>

        {/* Strip */}
        <div className="relative z-10 mt-8 flex-1 lg:mt-6 lg:flex lg:flex-col lg:justify-center">
          <div
            ref={stripRef}
            className={[
              // Mobile/Tablet: native horizontal snap scroller
              "flex gap-4 overflow-x-auto px-6 pb-10 [scroll-snap-type:x_mandatory] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
              // Desktop: GSAP transforms this; disable native scroll, allow overflow
              "lg:gap-6 lg:overflow-visible lg:px-10 lg:pb-0 lg:[scroll-snap-type:none]",
              // Mobile sizing helpers
              "snap-x snap-mandatory",
            ].join(" ")}
          >
            {SCENES.map((scene, i) => (
              <ReelCard key={scene.seed} scene={scene} index={i} />
            ))}

            {/* Trailing CTA card */}
            <Link
              href="/portfoy"
              className={[
                "group relative flex shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-brand/30 bg-muted/20 p-8 transition-colors hover:border-brand-light",
                "h-[70vh] w-[80vw] sm:w-[60vw] md:w-[420px]",
                "lg:h-[68vh] lg:w-[420px]",
              ].join(" ")}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-light">
                Daha fazlası
              </div>
              <div>
                <div className="font-display text-3xl font-semibold leading-tight md:text-4xl">
                  Tüm portföy
                </div>
                <div className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                  Portföye git
                  <HiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </Link>
          </div>

          {/* Mobile/tablet hint */}
          <div className="mt-2 flex items-center justify-center gap-3 px-6 pb-12 font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground lg:hidden">
            <span className="h-px w-8 bg-border" />
            Kaydır
            <span className="h-px w-8 bg-border" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ReelCard({ scene, index }: { scene: Scene; index: number }) {
  return (
    <article
      className={[
        "group relative flex shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-muted/20",
        // Mobile/Tablet: portrait-ish card, ~80vw wide
        "h-[70vh] w-[80vw] sm:w-[60vw] md:h-[72vh] md:w-[440px]",
        // Desktop: fixed width strip cards
        "lg:h-[68vh] lg:w-[520px]",
      ].join(" ")}
    >
      <Image
        src={pic(scene.seed, 1200, 1600)}
        alt={`${scene.title} — ${scene.category}`}
        fill
        sizes="(max-width: 1024px) 80vw, 520px"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        priority={index < 2}
      />

      {/* Gradient veil */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />

      {/* Card content */}
      <div className="relative z-10 mt-auto flex w-full flex-col gap-3 p-6 md:p-7">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.35em] text-white/70">
          <span>{scene.category}</span>
          <span>{scene.year}</span>
        </div>
        <h3 className="font-display text-2xl font-semibold leading-tight text-white md:text-3xl">
          {scene.title}
        </h3>
        <div className="mt-1 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/60 transition-colors group-hover:text-brand-light">
          <span className="h-px w-6 bg-current" />
          Sahne {String(index + 1).padStart(2, "0")}
        </div>
      </div>
    </article>
  );
}
