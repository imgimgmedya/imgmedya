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
          className="relative overflow-hidden rounded-[32px] border border-border bg-gradient-to-br from-muted/60 via-muted/20 to-muted/60 px-8 py-16 md:px-16 md:py-24"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-accent">
              Sıradaki proje sizin olsun
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-6xl">
              Bir hikayeniz var.
              <br />
              <span className="italic text-muted-foreground">
                Birlikte ekrana taşıyalım.
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground">
              Ücretsiz keşif görüşmesi planlayın, projenizin tüm detaylarını
              birlikte konuşalım. 24 saat içinde dönüş sözü.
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
                className="rounded-full border border-border bg-background px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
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
