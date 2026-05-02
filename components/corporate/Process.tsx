"use client";

import { motion } from "motion/react";

const STEPS = [
  {
    n: "01",
    label: "Foundation",
    title: "Strateji & Brief",
    desc: "Marka konumlanması, hedef kitle haritası, mesaj mimarisi. Kamera açılmadan önce kurulan stratejik temel.",
  },
  {
    n: "02",
    label: "Concept",
    title: "Konsept & Storyboard",
    desc: "Görsel dil, ritim ve sahne planı. Yaratıcı yönü ve marka sesini birlikte şekillendiriyoruz.",
  },
  {
    n: "03",
    label: "Production",
    title: "Prodüksiyon",
    desc: "Sinema kameraları, deneyimli ekip ve titiz set yönetimi. Brief'in fiziksel dünyaya çevrildiği faz.",
  },
  {
    n: "04",
    label: "Post",
    title: "Post & Teslimat",
    desc: "Kurgu, renk, ses tasarımı ve formata özel kesimler. Marka diliyle final cila.",
  },
  {
    n: "05",
    label: "Optimize",
    title: "Yayın & AI Optimizasyon",
    desc: "Performans verisi, AI destekli varyasyon üretimi ve kanal bazında sürekli iyileştirme.",
  },
];

export function Process() {
  return (
    <section className="relative border-t border-border bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Süreç
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Brief&apos;ten yayına,
              <br />
              uçtan uca markalaşma partneri.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Her aşamada aynı ekip, aynı stratejik hat. Kamera açılmadan önceki
            haftalar da, yayın sonrası optimizasyon da bizim işimiz.
          </p>
        </div>

        {/* Connecting line + steps */}
        <div className="relative mt-16">
          {/* Subtle horizontal connector (desktop only) */}
          <div className="pointer-events-none absolute left-0 right-0 top-[58px] hidden h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent lg:block" />

          <div className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((step, idx) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative flex flex-col bg-background p-6 transition-colors hover:bg-muted/30 md:p-8"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-2xl font-semibold text-brand-light md:text-3xl">
                    {step.n}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    {step.label}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold leading-tight md:text-xl">
                  {step.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {step.desc}
                </p>

                <div className="mt-8 h-px w-10 bg-foreground/30 transition-all group-hover:w-20 group-hover:bg-accent" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
