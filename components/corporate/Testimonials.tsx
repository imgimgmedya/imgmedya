"use client";

import { motion } from "motion/react";

const QUOTES = [
  {
    quote:
      "IMG ekibi, brief'imizi sinematik bir hikayeye dönüştürdü. Reklam kampanyamız sosyal medyada %180 etkileşim artışı sağladı.",
    name: "Selen Aksoy",
    role: "Pazarlama Direktörü, NUVA Cosmetics",
  },
  {
    quote:
      "Fuar prodüksiyonumuzu uçtan uca yönettiler. Aynı gün teslim edilen sosyal medya içerikleri stand'imize gelen ziyaretçi sayısını ikiye katladı.",
    name: "Murat Ekinci",
    role: "Etkinlik Yöneticisi, ITW",
  },
  {
    quote:
      "Tanıtım filmimiz, yatırımcı sunumlarımızda fark yaratan bir araca dönüştü. Her detay özenle düşünülmüş.",
    name: "Aslı Yıldız",
    role: "Kurucu Ortak, Kıvılcım VC",
  },
];

export function Testimonials() {
  return (
    <section className="border-t border-border bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Müşteri Sözleri
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
            Bizimle çalışmak nasıl bir şey?
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {QUOTES.map((q, idx) => (
            <motion.figure
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-3xl border border-border bg-muted/30 p-8 transition-colors hover:border-brand/40"
            >
              <div className="font-display text-5xl leading-none text-brand-light">&ldquo;</div>
              <blockquote className="mt-4 text-base leading-relaxed text-foreground">
                {q.quote}
              </blockquote>
              <figcaption className="mt-8 border-t border-border pt-5">
                <div className="font-medium text-foreground">{q.name}</div>
                <div className="mt-1 text-xs text-muted-foreground">{q.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
