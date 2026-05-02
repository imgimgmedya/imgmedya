"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const STORAGE_KEY = "imgmedya:intro-shown";

export function IntroSequence() {
  const [show, setShow] = useState(false);
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"hidden" | "loading" | "exit">("hidden");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    setShow(true);
    setPhase("loading");

    // Defansif temizlik — herhangi bir önceki run'dan kalma overflow lock'ını sıfırla
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (phase !== "loading") return;
    let raf = 0;
    const start = performance.now();
    const dur = 1800;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setCount(100);
        setTimeout(() => setPhase("exit"), 450);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  useEffect(() => {
    if (phase !== "exit") return;
    const t = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem(STORAGE_KEY, "1");
    }, 1000);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background"
        >
          {/* Subtle navy radial */}
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(77,99,216,0.18), transparent 60%)",
            }}
          />

          {/* Vertical guide lines — architectural blueprint */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: phase === "exit" ? 0 : 1 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
            className="pointer-events-none absolute left-[12%] top-0 h-full w-px origin-top bg-brand/30"
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: phase === "exit" ? 0 : 1 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.18 }}
            className="pointer-events-none absolute right-[12%] top-0 h-full w-px origin-top bg-brand/30"
          />

          {/* Top strip — phase label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === "exit" ? 0 : 0.7 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="absolute left-1/2 top-10 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-px w-6 bg-brand-light" />
              Studio · Foundation
              <span className="h-px w-6 bg-brand-light" />
            </span>
          </motion.div>

          {/* Center stack: wordmark */}
          <div className="relative z-10 flex w-full flex-col items-center px-6">
            {/* Thin top accent line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mb-10 h-px w-24 origin-center bg-brand-light"
            />

            {/* Wordmark */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="overflow-hidden"
            >
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[12vw] font-semibold leading-none tracking-tight text-foreground md:text-[8vw]"
              >
                IMG MEDYA
              </motion.div>
            </motion.div>

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === "exit" ? 0 : 0.8 }}
              transition={{ duration: 0.5, delay: 0.85 }}
              className="mt-6 font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground md:text-xs"
            >
              İnovatif Marka Geliştirme
            </motion.div>
          </div>

          {/* Bottom row: counter + status */}
          <div className="absolute inset-x-0 bottom-10 flex items-end justify-between px-10 font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground md:px-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === "exit" ? 0 : 0.7 }}
              transition={{ duration: 0.4, delay: 0.6 }}
            >
              {phase === "exit" ? "Hazır" : "Yapı kuruluyor"}
            </motion.span>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="font-display text-2xl font-semibold tabular-nums text-brand-light md:text-3xl"
            >
              {String(count).padStart(3, "0")}
              <span className="ml-1 text-xs text-muted-foreground">%</span>
            </motion.span>
          </div>

          {/* Exit: clean bottom-up shutter */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={phase === "exit" ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-full origin-bottom bg-background"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
