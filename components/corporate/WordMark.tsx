"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { pic } from "@/lib/images";

const BG_SEED = "imgmedya-wordmark-cinema-2026";

export function WordMark() {
  const bgUrl = pic(BG_SEED, 2400, 800);
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Yazı içi görsel: scroll boyunca yatay parallax (200%'lik bg üzerinde 0→100% kayar)
  const textBgX = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : ["0%", "100%"],
  );
  // Yazı: nefes alma — küçük zoom in/out
  const textScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduced ? [1, 1, 1] : [0.94, 1.04, 0.98],
  );
  // Atmosferik fon: ters yönde subtle parallax
  const bgScale = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [1.1, 1.1] : [1.05, 1.2],
  );
  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : ["-3%", "3%"],
  );

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-y border-border bg-background py-20 md:py-28"
    >
      {/* Atmospheric backdrop with parallax */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0"
      >
        <Image
          src={bgUrl}
          alt=""
          fill
          sizes="100vw"
          aria-hidden
          className="object-cover opacity-25 blur-3xl"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(77,99,216,0.18), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-[100vw]">
        {/* Wordmark — image-clipped + scroll parallax */}
        <h2
          aria-label="IMG MEDYA"
          className="relative whitespace-nowrap text-center font-display text-[18vw] font-semibold leading-none tracking-tighter md:text-[16vw] lg:text-[15vw]"
        >
          <motion.span
            className="inline-block"
            style={{
              scale: textScale,
              backgroundImage: `url(${bgUrl})`,
              backgroundSize: "200% auto",
              backgroundPositionY: "center",
              backgroundPositionX: textBgX,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              WebkitTextFillColor: "transparent",
              transformOrigin: "center center",
            }}
          >
            IMGMEDYA
          </motion.span>
        </h2>

        {/* Alt etiket — kurumsal */}
        <div className="relative mx-auto mt-8 flex max-w-7xl items-center justify-between px-6 font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground lg:px-10">
          <span>est · 2014</span>
          <span className="hidden md:inline">İstanbul · brand &amp; film studio</span>
          <span>v. 26</span>
        </div>
      </div>
    </section>
  );
}
