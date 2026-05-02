"use client";

import { motion } from "motion/react";

const STATS = [
  { value: "12", suffix: "", label: "Yıl deneyim" },
  { value: "180", suffix: "+", label: "Tamamlanan proje" },
  { value: "60", suffix: "+", label: "Marka iş birliği" },
  { value: "24", suffix: "M+", label: "Toplam erişim" },
  { value: "92", suffix: "%", label: "Ort. performans artışı" },
  { value: "5", suffix: "", label: "Sürekli stüdyo disiplini" },
];

export function OutcomeWall() {
  return (
    <section className="relative border-t border-border bg-background py-16 md:py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(77,99,216,0.14), transparent 55%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.35em] text-brand-light">
              <span className="h-px w-8 bg-brand-light/60" />
              Track Record
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-4xl">
              Ölçülebilir sonuç. <span className="text-muted-foreground">Kalıcı temel.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            12 yıl boyunca markalarla kurduğumuz iş birliklerinin sayılarla
            kayıt altına alınmış özeti.
          </p>
        </div>

        {/* Wall — compact grid */}
        <div className="mt-10 grid grid-cols-2 border-l border-t border-border md:mt-12 md:grid-cols-3">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group flex flex-col justify-between gap-4 border-b border-r border-border p-5 transition-colors hover:bg-muted/20 md:p-6"
            >
              <span className="font-display text-4xl font-semibold leading-none tracking-tight tabular-nums text-foreground transition-colors group-hover:text-brand-light md:text-5xl">
                {s.value}
                <span className="text-brand-light">{s.suffix}</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:text-[11px]">
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 max-w-xl font-display text-base italic leading-relaxed text-muted-foreground md:text-lg">
          Geride bıraktığımız on iki yılın özeti. Önümüzdeki on yılın temeli.
        </p>
      </div>
    </section>
  );
}
