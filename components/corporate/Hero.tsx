"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { HiArrowRight, HiPlay } from "react-icons/hi2";
import { SITE } from "@/lib/constants";
import { AnimatedMesh } from "@/components/shared/AnimatedMesh";
import { CountUp } from "@/components/shared/CountUp";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { pic } from "@/lib/images";

const lineVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <AnimatedMesh />

      {/* Üst etiket bandı */}
      <div className="border-b border-border bg-background/40 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3 text-[11px] uppercase tracking-[0.25em] text-muted-foreground lg:px-10">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Stüdyo açık · 2026 takvim doluyor
          </span>
          <span className="hidden font-mono md:block">
            ist · {new Date().toLocaleDateString("tr-TR")}
          </span>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-12 pb-24 md:grid-cols-2 md:gap-16 md:pt-24 md:pb-32 lg:px-10">
        {/* Sol: Mesaj + CTA */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            AI Destekli Prodüksiyon Stüdyosu
          </motion.span>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={container}
            className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
          >
            <motion.span variants={lineVariants} className="block overflow-hidden">
              <span className="block">Marka <span className="italic shimmer-text">hikayenizi</span></span>
            </motion.span>
            <motion.span variants={lineVariants} className="block overflow-hidden">
              <span className="block">sinematik diliyle</span>
            </motion.span>
            <motion.span variants={lineVariants} className="block overflow-hidden">
              <span className="block">anlatıyoruz.</span>
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            Reklam, tanıtım ve röportaj prodüksiyonları. Geleneksel sinema
            kalitesi ile yeni nesil AI üretim teknolojilerini bir araya
            getiriyoruz.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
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
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <HiPlay className="text-accent" />
              Portföyü İzle
            </MagneticButton>
          </motion.div>

          {/* Mini istatistik — count up */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.7 }}
            className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-8"
          >
            <Stat to={180} suffix="+" label="Tamamlanan Proje" />
            <Stat to={60} suffix="+" label="Marka İş Birliği" />
            <Stat to={12} label="Yıllık Deneyim" />
          </motion.div>
        </div>

        {/* Sağ: Sinema kamerası LCD ekranı */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <CameraScreen />

          {/* Float etiketler — kamera çerçevesinden dışarı */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-8 top-20 hidden rounded-2xl border border-border bg-background/90 px-4 py-3 text-xs shadow-xl backdrop-blur-md md:block"
          >
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Son Proje
            </div>
            <div className="mt-1 font-medium">Reklam Filmi · NUVA</div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-8 bottom-24 hidden rounded-2xl border border-border bg-background/90 px-4 py-3 text-xs shadow-xl backdrop-blur-md md:block"
          >
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Aktif
            </div>
            <div className="mt-1 font-medium">3 prodüksiyon ekibi</div>
          </motion.div>
        </motion.div>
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
      <div className="font-display text-2xl font-semibold text-foreground md:text-3xl">
        <CountUp to={to} suffix={suffix} />
      </div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function CameraScreen() {
  return (
    <div
      className="relative rounded-[6px] p-[10px] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.85)]"
      style={{
        background: "#0a0a0a",
        boxShadow:
          "0 40px 100px -30px rgba(0,0,0,0.85), inset 0 0 0 1px #1c1c1c, inset 0 1px 0 rgba(255,255,255,0.04)",
      }}
    >
      {/* Üst bezel: küçük REC LED + marka */}
      <div className="mb-[8px] flex items-center justify-between px-1 font-mono text-[8px] uppercase tracking-[0.35em] text-white/30">
        <span className="flex items-center gap-1.5">
          <span className="relative flex h-1 w-1">
            <span className="absolute inset-0 animate-ping rounded-full bg-red-500 opacity-70" />
            <span className="relative h-1 w-1 rounded-full bg-red-500" />
          </span>
        </span>
        <span>IMG · CINE</span>
        <span className="opacity-0">•</span>
      </div>

      {/* LCD ekran */}
      <div
        className="relative aspect-[9/16] w-full overflow-hidden rounded-[3px]"
        style={{
          boxShadow:
            "inset 0 0 0 1px #000, inset 0 0 0 2px #0f0f0f, inset 0 0 30px rgba(0,0,0,0.55)",
        }}
      >
        <Image
          src={pic("imgmedya-hero-showreel-2026", 720, 1280)}
          alt="Showreel 2026"
          fill
          priority
          sizes="(max-width: 768px) 80vw, 320px"
          className="object-cover"
        />

        {/* Renk dolgusu animasyonu */}
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle at 20% 30%, rgba(212,255,0,0.22), transparent 60%)",
              "radial-gradient(circle at 80% 70%, rgba(120,140,255,0.22), transparent 60%)",
              "radial-gradient(circle at 30% 80%, rgba(255,80,180,0.18), transparent 60%)",
              "radial-gradient(circle at 20% 30%, rgba(212,255,0,0.22), transparent 60%)",
            ],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />

        {/* HUD üst sol: REC + TC */}
        <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5 font-mono text-[9px] tabular-nums tracking-tight text-red-500">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-red-500 opacity-70" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-red-500" />
          </span>
          <span className="text-white/90">●REC</span>
          <Timecode />
        </div>

        {/* HUD üst sağ: FPS · ISO · WB */}
        <div className="absolute right-2.5 top-2.5 flex items-center gap-2 font-mono text-[9px] tabular-nums tracking-tight text-white/85">
          <span>24<span className="text-white/40">P</span></span>
          <span className="text-white/40">·</span>
          <span>ISO 800</span>
          <span className="text-white/40">·</span>
          <span>5600<span className="text-white/40">K</span></span>
        </div>

        {/* Sol kenar: ses meter (yatay 2 dikey çubuk, sade) */}
        <AudioMeter className="absolute left-2.5 top-1/2 -translate-y-1/2" />

        {/* Sağ kenar: histogram (ince yarı saydam dikdörtgen pattern) */}
        <Histogram className="absolute right-2.5 top-1/2 -translate-y-1/2" />

        {/* Merkez ince crosshair (focus point) */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative h-3 w-3">
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/30" />
            <div className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-white/30" />
          </div>
        </div>

        {/* Alt sol: codec + format */}
        <div className="absolute bottom-12 left-2.5 font-mono text-[9px] tabular-nums tracking-tight text-white/80">
          4K UHD <span className="text-white/40">·</span> S-LOG3 <span className="text-white/40">·</span> XAVC
        </div>

        {/* Alt sağ: batarya + kart */}
        <div className="absolute bottom-12 right-2.5 flex items-center gap-1.5 font-mono text-[9px] tabular-nums tracking-tight text-white/80">
          <BatteryGlyph />
          <span>92%</span>
          <span className="text-white/40">·</span>
          <span className="text-emerald-400">CFexpress</span>
        </div>

        {/* Alt başlık alanı */}
        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between">
          <div>
            <div className="font-display text-2xl font-semibold leading-tight text-white drop-shadow">
              Showreel
              <br />
              2026
            </div>
            <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.2em] text-white/60">
              {SITE.name} · Studio
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Oynat"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground"
          >
            <HiPlay size={16} />
          </motion.button>
        </div>

        {/* İnce scanline */}
        <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.025)_0px,rgba(255,255,255,0.025)_1px,transparent_1px,transparent_3px)]" />

        {/* Cam parlaması — köşeden ince diagonal ışık */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.05)_0%,transparent_24%)]" />
      </div>

      {/* Alt bezel: marka */}
      <div className="mt-[8px] flex items-center justify-between px-1 font-mono text-[8px] uppercase tracking-[0.4em] text-white/25">
        <span>FX-9</span>
        <span>4K · 16-bit RAW</span>
      </div>
    </div>
  );
}

function Timecode() {
  const [frames, setFrames] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setFrames((f) => f + 1), 1000 / 24);
    return () => clearInterval(id);
  }, []);
  const fps = 24;
  const sec = Math.floor(frames / fps);
  const hh = String(Math.floor(sec / 3600) % 100).padStart(2, "0");
  const mm = String(Math.floor(sec / 60) % 60).padStart(2, "0");
  const ss = String(sec % 60).padStart(2, "0");
  const ff = String(frames % fps).padStart(2, "0");
  return (
    <span className="ml-1 tabular-nums text-white/90">
      {hh}:{mm}:{ss}
      <span className="text-white/50">:{ff}</span>
    </span>
  );
}

function AudioMeter({ className = "" }: { className?: string }) {
  const bars = 22;
  return (
    <div className={`flex h-24 gap-[2px] ${className}`}>
      {[0, 1].map((ch) => (
        <div key={ch} className="flex h-full w-[3px] flex-col-reverse gap-[1px]">
          {Array.from({ length: bars }).map((_, i) => {
            const isPeak = i > bars - 3;
            return (
              <motion.div
                key={i}
                animate={{ opacity: [0.15, 0.95, 0.3] }}
                transition={{
                  duration: 0.8 + ((i + ch) % 4) * 0.2,
                  repeat: Infinity,
                  delay: (i + ch * 2) * 0.04,
                  ease: "easeInOut",
                }}
                className="h-full w-full"
                style={{
                  background: isPeak ? "#ef4444" : "#ffffff",
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

function Histogram({ className = "" }: { className?: string }) {
  // Statik gibi görünen ama hafif titreşen mini histogram
  const heights = [25, 40, 55, 75, 88, 92, 80, 65, 50, 38, 30, 24, 20];
  return (
    <div className={`flex h-16 items-end gap-[1.5px] ${className}`}>
      {heights.map((h, i) => (
        <motion.div
          key={i}
          animate={{ scaleY: [1, 1 + (i % 3) * 0.05, 1] }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            delay: i * 0.05,
            ease: "easeInOut",
          }}
          style={{ height: `${h}%` }}
          className="w-[3px] origin-bottom bg-white/55"
        />
      ))}
    </div>
  );
}

function BatteryGlyph() {
  return (
    <span className="relative inline-flex h-[8px] w-[14px] items-center rounded-[1px] border border-white/55">
      <span className="absolute -right-[2px] top-1/2 h-[4px] w-[1.5px] -translate-y-1/2 rounded-[1px] bg-white/55" />
      <span className="ml-[1px] block h-[60%] w-[80%] bg-white/85" />
    </span>
  );
}
