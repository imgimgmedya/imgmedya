"use client";

import { motion } from "motion/react";

export function AnimatedMesh() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        animate={{
          x: ["-10%", "20%", "-10%"],
          y: ["-10%", "10%", "-10%"],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-1/4 top-0 h-[60vh] w-[60vh] rounded-full opacity-50 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(212,255,0,0.4) 0%, rgba(212,255,0,0) 70%)",
        }}
      />
      <motion.div
        animate={{
          x: ["10%", "-20%", "10%"],
          y: ["10%", "-15%", "10%"],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-1/4 top-1/3 h-[70vh] w-[70vh] rounded-full opacity-30 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(120,140,255,0.4) 0%, rgba(120,140,255,0) 70%)",
        }}
      />
      <motion.div
        animate={{
          x: ["-5%", "15%", "-5%"],
          y: ["20%", "-10%", "20%"],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 left-1/3 h-[50vh] w-[50vh] rounded-full opacity-40 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,80,180,0.3) 0%, rgba(255,80,180,0) 70%)",
        }}
      />
    </div>
  );
}
