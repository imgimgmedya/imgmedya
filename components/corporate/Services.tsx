"use client";

import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { HiArrowUpRight } from "react-icons/hi2";
import { SERVICES, type Service } from "@/lib/constants";

export function Services() {
  const [featured, ...rest] = SERVICES;

  return (
    <section className="relative border-t border-border bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Hizmetler
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Markanızı önce kuruyoruz,
              <br />
              sonra ekrana taşıyoruz.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Marka stratejisinden post-prodüksiyona kadar tüm süreç tek elden,
            deneyimli bir ekiple. Her hizmette modüler paketler ve esnek bütçe
            seçenekleri mevcuttur.
          </p>
        </div>

        {/* Featured: Marka Stratejisi */}
        <FeaturedCard service={featured} />

        {/* Grid: Production services */}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {rest.map((service, idx) => (
            <ServiceCard key={service.slug} service={service} idx={idx + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ service }: { service: Service }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const bg = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, rgba(77,99,216,0.22), transparent 70%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
      }}
      className="relative mt-16"
    >
      <Link
        href={`/hizmetler/${service.slug}`}
        className="group relative block overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-br from-muted/60 via-muted/30 to-background p-8 transition-colors hover:border-brand/60 md:p-12"
      >
        <motion.div
          style={{ background: bg }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-brand-light">
                01 · Foundation
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-brand/60 to-transparent" />
            </div>

            <h3 className="mt-6 font-display text-3xl font-semibold leading-tight md:text-5xl">
              {service.title}
            </h3>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {service.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {service.highlights.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-brand/30 bg-background/40 px-3 py-1.5 text-xs text-foreground/85"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm font-medium text-foreground transition-all group-hover:text-accent md:flex-col md:items-end md:gap-2">
            <span className="md:order-2">Detayı gör</span>
            <HiArrowUpRight className="text-2xl transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:order-1 md:text-3xl" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function ServiceCard({ service, idx }: { service: Service; idx: number }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const bg = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, rgba(77,99,216,0.16), transparent 70%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: idx * 0.06 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
      }}
      className="relative"
    >
      <Link
        href={`/hizmetler/${service.slug}`}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-muted/30 p-8 transition-colors hover:border-brand/40"
      >
        <motion.div
          style={{ background: bg }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative">
          <div className="flex items-start justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              0{idx + 1}
            </span>
            <HiArrowUpRight className="text-2xl text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
          </div>

          <h3 className="mt-8 font-display text-2xl font-semibold md:text-3xl">
            {service.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {service.short}
          </p>
        </div>

        <div className="relative mt-10 flex flex-wrap gap-2">
          {service.highlights.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-background/60 px-3 py-1 text-[11px] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </Link>
    </motion.div>
  );
}
