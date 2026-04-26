"use client";

import Link from "next/link";
import { motion, useMotionValue, useMotionTemplate } from "motion/react";
import { HiArrowUpRight } from "react-icons/hi2";
import { SERVICES, type Service } from "@/lib/constants";

export function Services() {
  return (
    <section className="relative border-t border-border bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Hizmetler
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Bir filmi unutulmaz kılan
              <br />
              her detayı sunuyoruz.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Konseptten ekrana kadar tüm prodüksiyon süreci tek elden, deneyimli
            bir ekiple. Her hizmette modüler paketler ve esnek bütçe seçenekleri
            mevcuttur.
          </p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {SERVICES.map((service, idx) => (
            <ServiceCard key={service.slug} service={service} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, idx }: { service: Service; idx: number }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const bg = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, rgba(212,255,0,0.18), transparent 70%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: idx * 0.08 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
      }}
      className="relative"
    >
      <Link
        href={`/hizmetler/${service.slug}`}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-muted/30 p-8 transition-colors hover:border-accent/40"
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
