"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { HiArrowRight } from "react-icons/hi2";

export function CtaBanner() {
  return (
    <section className="border-t border-border bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[32px] border border-brand/30 bg-gradient-to-br from-muted/60 via-muted/20 to-muted/60 px-8 py-16 md:px-16 md:py-24"
        >
          {/* Brand-light glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-light/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
          {/* Faint accent kicker */}
          <div className="pointer-events-none absolute right-1/4 top-0 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.35em] text-brand-light">
              <span className="h-px w-8 bg-brand-light/60" />
              Sıradaki marka inşası
              <span className="h-px w-8 bg-brand-light/60" />
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-6xl">
              Brief&apos;iniz hazır mı?
              <br />
              <span className="text-muted-foreground">Önce inşa edelim.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground">
              Ücretsiz bir keşif görüşmesinde markanızı, hedeflerinizi ve
              brief&apos;inizi konuşalım. 24 saat içinde dönüş sözü.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/teklif-al"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-accent-foreground transition-transform hover:scale-105"
              >
                Teklif Al
                <HiArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/iletisim"
                className="rounded-full border border-border bg-background px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-brand/60"
              >
                Bizimle Tanışın
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
