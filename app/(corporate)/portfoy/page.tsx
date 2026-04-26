"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { HiPlay } from "react-icons/hi2";
import { pic } from "@/lib/images";

const CATEGORIES = [
  "Tümü",
  "Reklam Filmi",
  "Tanıtım Filmi",
  "Organizasyon",
  "Röportaj",
] as const;

const PROJECTS = [
  { id: 1, title: "NUVA — Yeni Sezon", category: "Reklam Filmi", year: "2026", seed: "nuva-yeni-sezon" },
  { id: 2, title: "BOSCH — Akıllı Yaşam", category: "Tanıtım Filmi", year: "2025", seed: "bosch-akilli-yasam" },
  { id: 3, title: "ITW 2025 Aftermovie", category: "Organizasyon", year: "2025", seed: "itw-aftermovie" },
  { id: 4, title: "Mahir Ünal Söyleşisi", category: "Röportaj", year: "2025", seed: "mahir-soylesi" },
  { id: 5, title: "BIM — Biz Bir Aileyiz", category: "Reklam Filmi", year: "2024", seed: "bim-aile" },
  { id: 6, title: "Aselsan Lansman", category: "Organizasyon", year: "2024", seed: "aselsan-lansman" },
  { id: 7, title: "Garanti BBVA — 80. Yıl", category: "Tanıtım Filmi", year: "2024", seed: "garanti-80yil" },
  { id: 8, title: "Vakıfbank — Üretmek İçin", category: "Reklam Filmi", year: "2024", seed: "vakif-uretmek" },
  { id: 9, title: "Selen Aksoy — CEO Sohbeti", category: "Röportaj", year: "2023", seed: "selen-ceo" },
];

export default function PortfolioPage() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("Tümü");

  const filtered = useMemo(
    () =>
      active === "Tümü"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === active),
    [active]
  );

  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Portföy
          </span>
          <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
            Bugüne kadar dokunduğumuz hikayeler.
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full border px-5 py-2 text-sm transition-all ${
                active === c
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-muted"
              >
                <Image
                  src={pic(p.seed, 800, 1000)}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <div className="flex items-start justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-white/70">
                    <span>{p.year}</span>
                    <span>{p.category}</span>
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <h3 className="font-display text-2xl font-semibold leading-tight text-white">
                      {p.title}
                    </h3>
                    <button
                      aria-label="Oynat"
                      className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform group-hover:scale-110"
                    >
                      <HiPlay size={18} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
