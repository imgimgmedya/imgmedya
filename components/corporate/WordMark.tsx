"use client";

import { motion } from "motion/react";

export function WordMark() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-background py-16 md:py-24">
      <div className="relative mx-auto max-w-[100vw]">
        {/* Maskelenmiş büyük yazı */}
        <h2
          aria-label="IMG MEDYA"
          className="relative whitespace-nowrap text-center font-display text-[28vw] font-semibold leading-none tracking-tighter md:text-[22vw]"
          style={{
            backgroundImage:
              "linear-gradient(120deg, #d4ff00 0%, #ffffff 25%, #788cff 50%, #ff50b4 75%, #d4ff00 100%)",
            backgroundSize: "300% 100%",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
            WebkitTextFillColor: "transparent",
          }}
        >
          <motion.span
            className="block"
            animate={{ backgroundPositionX: ["0%", "100%", "0%"] }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            style={{
              backgroundImage:
                "linear-gradient(120deg, #d4ff00 0%, #ffffff 25%, #788cff 50%, #ff50b4 75%, #d4ff00 100%)",
              backgroundSize: "300% 100%",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              WebkitTextFillColor: "transparent",
            }}
          >
            IMGMEDYA
          </motion.span>
        </h2>

        {/* Alt etiket */}
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between px-6 font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground lg:px-10">
          <span>est · 2014</span>
          <span className="hidden md:inline">İstanbul · production studio</span>
          <span>v. 26</span>
        </div>
      </div>
    </section>
  );
}
