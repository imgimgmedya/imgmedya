"use client";

import { motion } from "motion/react";

const STEPS = [
  {
    n: "01",
    title: "Brief & Strateji",
    desc: "Marka hedeflerinizi anlıyor, hikaye kıvılcımını yakalıyoruz.",
  },
  {
    n: "02",
    title: "Konsept & Storyboard",
    desc: "Görsel dili, ritmi ve sahne planını birlikte şekillendiriyoruz.",
  },
  {
    n: "03",
    title: "Prodüksiyon",
    desc: "Sinema kameraları, deneyimli ekip ve titiz set yönetimi.",
  },
  {
    n: "04",
    title: "Post & Teslimat",
    desc: "Kurgu, renk, ses ve formata özel kesimlerle ekrana hazır.",
  },
];

export function Process() {
  return (
    <section className="relative border-t border-border bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Süreç
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
            Konseptten teslime,
            <br />
            uçtan uca yanınızdayız.
          </h2>
        </div>

        <div className="mt-16 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bg-background p-8 transition-colors hover:bg-muted/40"
            >
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                {step.n}
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {step.desc}
              </p>
              <div className="mt-8 h-px w-12 bg-foreground/40 transition-all group-hover:w-24 group-hover:bg-accent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
