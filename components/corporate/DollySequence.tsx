"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { HiPlay } from "react-icons/hi2";
import { FaVideo } from "react-icons/fa6";
import { pic } from "@/lib/images";

type Scene = {
  title: string;
  category: string;
  year: string;
  seed: string;
};

const SCENES: Scene[] = [
  { title: "NUVA Cosmetics", category: "Reklam Filmi", year: "2026", seed: "nuva-cosmetics-2026" },
  { title: "BOSCH Türkiye", category: "Tanıtım Filmi", year: "2025", seed: "bosch-tr-2025" },
  { title: "Istanbul Tech Week", category: "Organizasyon", year: "2025", seed: "itw-2025" },
  { title: "Mahir Ünal · Söyleşi", category: "Röportaj", year: "2025", seed: "mahir-unal-portrait" },
  { title: "BIM Pazarlama", category: "Reklam Filmi", year: "2024", seed: "bim-2024" },
  { title: "Aselsan Lansman", category: "Organizasyon", year: "2024", seed: "aselsan-launch" },
];

export function DollySequence() {
  const [reduced, setReduced] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const mqlMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqlMobile = window.matchMedia("(max-width: 767px)");
    setReduced(mqlMotion.matches);
    setIsMobile(mqlMobile.matches);
    setHydrated(true);
    const onMotion = () => setReduced(mqlMotion.matches);
    const onMobile = () => setIsMobile(mqlMobile.matches);
    mqlMotion.addEventListener("change", onMotion);
    mqlMobile.addEventListener("change", onMobile);
    return () => {
      mqlMotion.removeEventListener("change", onMotion);
      mqlMobile.removeEventListener("change", onMobile);
    };
  }, []);

  if (!hydrated) {
    return <DollyFallback layout="grid" />;
  }

  if (reduced) return <DollyFallback layout="grid" />;
  if (isMobile) return <DollyFallback layout="touch" />;

  return <DollyJacked />;
}

function DollyJacked() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Yatay strip — son karta kadar kaydırır (kart sayısına göre hesaplanmış)
  const stripX = useTransform(scrollYProgress, [0, 1], ["0%", "-78%"]);
  // Kamera ikonu rail'de soldan sağa kayar
  const cameraLeft = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  // Paralaks: arka plan etiketi sahneden farklı hızda kayar
  const overlayX = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  // İlerleme yüzdesi (HUD)
  const pct = useTransform(scrollYProgress, (v) => `${Math.round(v * 100)}%`);

  return (
    <section
      ref={ref}
      className="relative border-t border-border bg-muted/20"
      style={{ height: "420vh" }}
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        {/* Atmospheric paralaks etiketi */}
        <motion.div
          style={{ x: overlayX }}
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 select-none whitespace-nowrap text-center font-display text-[18vw] font-semibold uppercase tracking-tight text-foreground/[0.04]"
        >
          DOLLY · TRACK · DOLLY · TRACK
        </motion.div>

        {/* Header + HUD */}
        <div className="relative px-6 pt-12 lg:px-10">
          <div className="flex items-end justify-between gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                Son İşler · Tracking Shot
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-5xl">
                Dolly track açık.
                <br />
                Kamera kayıyor.
              </h2>
            </div>
            <div className="hidden flex-col items-end gap-1 text-right md:flex">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                ↓ kaydırın
              </span>
              <motion.span className="font-mono text-2xl font-semibold text-accent">
                {pct}
              </motion.span>
            </div>
          </div>
        </div>

        {/* Rail (dolly track) */}
        <div className="relative mt-8 px-6 lg:px-10">
          <div className="relative h-14">
            {/* Üst rail */}
            <div className="absolute inset-x-0 top-3 h-[2px] bg-foreground/30" />
            {/* Alt rail */}
            <div className="absolute inset-x-0 bottom-3 h-[2px] bg-foreground/30" />
            {/* Traverse'ler (rail'in dikey çizgileri) */}
            <div
              className="absolute inset-x-0 inset-y-0 opacity-40"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, var(--foreground) 0, var(--foreground) 1px, transparent 1px, transparent 28px)",
              }}
            />
            {/* Sol/Sağ bumper */}
            <div className="absolute left-0 top-0 h-full w-1 bg-accent" />
            <div className="absolute right-0 top-0 h-full w-1 bg-accent" />
            {/* Dolly arabası (kamera) */}
            <motion.div
              style={{ left: cameraLeft }}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="flex items-center gap-2 rounded-md border border-accent bg-background px-2.5 py-1.5 shadow-[0_0_24px_rgba(212,255,0,0.4)]">
                <FaVideo className="text-accent" size={14} />
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-foreground">
                  DOLLY
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
              </div>
              {/* Tekerlekler */}
              <div className="mt-1 flex justify-between px-1">
                <div className="h-1.5 w-1.5 rounded-full bg-foreground/60" />
                <div className="h-1.5 w-1.5 rounded-full bg-foreground/60" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Yatay sahne şeridi */}
        <motion.div
          style={{ x: stripX }}
          className="mt-8 flex flex-1 items-center gap-6 pl-6 pr-[20vw] will-change-transform lg:pl-10"
        >
          {SCENES.map((scene, idx) => (
            <SceneCard key={scene.title} scene={scene} idx={idx} />
          ))}
        </motion.div>

        {/* Alt scanline */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </div>
    </section>
  );
}

function SceneCard({ scene, idx }: { scene: Scene; idx: number }) {
  return (
    <article className="group relative flex h-[64vh] w-[78vw] flex-shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-border bg-muted md:w-[68vw] lg:w-[58vw]">
      <Image
        src={pic(scene.seed, 1600, 1200)}
        alt={scene.title}
        fill
        sizes="(max-width: 1024px) 78vw, 58vw"
        priority={idx < 2}
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(212,255,0,0.18),transparent_55%)] mix-blend-overlay" />
      {/* Scanline */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 4px)",
        }}
      />

      {/* Üst HUD */}
      <div className="relative flex items-start justify-between p-8 text-white/80">
        <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
          REC · SAHNE {String(idx + 1).padStart(2, "0")}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.25em]">
          {scene.year}
        </span>
      </div>

      {/* Köşe çerçeveleri (kamera vizör hissi) */}
      <CornerBracket className="left-4 top-4" />
      <CornerBracket className="right-4 top-4 rotate-90" />
      <CornerBracket className="left-4 bottom-4 -rotate-90" />
      <CornerBracket className="right-4 bottom-4 rotate-180" />

      {/* Alt başlık alanı */}
      <div className="relative flex items-end justify-between gap-6 p-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/60">
            {scene.category}
          </p>
          <h3 className="mt-2 font-display text-3xl font-semibold leading-tight text-white md:text-5xl">
            {scene.title}
          </h3>
        </div>
        <button
          aria-label="Sahneyi oynat"
          className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform hover:scale-110"
        >
          <HiPlay size={22} />
        </button>
      </div>
    </article>
  );
}

function CornerBracket({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute h-5 w-5 border-l-2 border-t-2 border-white/70 ${className}`}
    />
  );
}

function DollyFallback({ layout }: { layout: "grid" | "touch" }) {
  return (
    <section className="border-t border-border bg-muted/20 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Son İşler
        </span>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-5xl">
          Dolly track açık.
          <br />
          Kamera kayıyor.
        </h2>
      </div>

      {layout === "touch" ? (
        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-6">
          {SCENES.map((scene, idx) => (
            <div key={scene.title} className="snap-center">
              <FallbackCard scene={scene} idx={idx} />
            </div>
          ))}
        </div>
      ) : (
        <div className="mx-auto mt-10 grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-10">
          {SCENES.map((scene, idx) => (
            <FallbackCard key={scene.title} scene={scene} idx={idx} />
          ))}
        </div>
      )}
    </section>
  );
}

function FallbackCard({ scene, idx }: { scene: Scene; idx: number }) {
  return (
    <article className="relative flex aspect-[4/5] w-[80vw] max-w-md flex-col justify-between overflow-hidden rounded-2xl border border-border bg-muted md:w-auto md:aspect-[3/4]">
      <Image
        src={pic(scene.seed, 800, 1000)}
        alt={scene.title}
        fill
        sizes="(max-width: 768px) 80vw, 33vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
      <div className="relative flex items-start justify-between p-6 text-white/80">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
          SAHNE {String(idx + 1).padStart(2, "0")}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
          {scene.year}
        </span>
      </div>
      <div className="relative flex items-end justify-between gap-4 p-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/60">
            {scene.category}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-white">
            {scene.title}
          </h3>
        </div>
        <button
          aria-label="Sahneyi oynat"
          className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground"
        >
          <HiPlay size={18} />
        </button>
      </div>
    </article>
  );
}
