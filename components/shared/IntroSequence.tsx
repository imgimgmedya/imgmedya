"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const STORAGE_KEY = "imgmedya:intro-shown";

export function IntroSequence() {
  const [show, setShow] = useState(false);
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"hidden" | "counting" | "exit">("hidden");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    setShow(true);
    setPhase("counting");
    document.documentElement.style.overflow = "hidden";
  }, []);

  useEffect(() => {
    if (phase !== "counting") return;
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
        setTimeout(() => setPhase("exit"), 350);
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
      document.documentElement.style.overflow = "";
    }, 1100);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background"
        >
          {/* Üst perde */}
          <motion.div
            initial={{ y: 0 }}
            animate={phase === "exit" ? { y: "-100%" } : { y: 0 }}
            transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 bg-background"
          />
          {/* Alt perde */}
          <motion.div
            initial={{ y: 0 }}
            animate={phase === "exit" ? { y: "100%" } : { y: 0 }}
            transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-background"
          />

          {/* İçerik */}
          <div className="relative z-10 flex w-full flex-col items-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.4em] text-muted-foreground"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              IMG · MEDYA · STUDIOS
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10 text-center"
            >
              <div className="font-display text-[18vw] font-semibold leading-none tracking-tight text-foreground md:text-[12vw]">
                {String(count).padStart(3, "0")}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1.6, delay: 0.3, ease: "easeInOut" }}
              className="mt-10 h-px w-[60vw] origin-left bg-gradient-to-r from-transparent via-accent to-transparent"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === "exit" ? 0 : 0.7 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="mt-6 font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
            >
              {phase === "exit" ? "Action" : "Set hazırlanıyor"}
            </motion.p>
          </div>

          {/* Köşe brackets — kamera vizör hissi */}
          <Bracket className="left-6 top-6" />
          <Bracket className="right-6 top-6 rotate-90" />
          <Bracket className="left-6 bottom-6 -rotate-90" />
          <Bracket className="right-6 bottom-6 rotate-180" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Bracket({ className = "" }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 0.7, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className={`absolute h-8 w-8 border-l-2 border-t-2 border-accent ${className}`}
    />
  );
}
