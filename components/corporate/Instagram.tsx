"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FaInstagram } from "react-icons/fa6";
import { SITE } from "@/lib/constants";
import { pic } from "@/lib/images";

const POSTS = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  seed: `imgmedya-ig-${i + 1}`,
}));

export function Instagram() {
  return (
    <section className="border-t border-border bg-muted/20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Instagram
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Setten anlık kareler,
              <br />
              perde arkası anlar.
            </h2>
          </div>
          <a
            href={SITE.social.instagram}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-border bg-background px-5 py-2.5 text-sm transition-colors hover:bg-muted md:self-end"
          >
            <FaInstagram />
            @imgmedya
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-6">
          {POSTS.map((post, idx) => (
            <motion.a
              key={post.id}
              href={SITE.social.instagram}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-border bg-muted"
            >
              <Image
                src={pic(post.seed, 600, 600)}
                alt={`Post ${post.id}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/50" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                <FaInstagram className="text-white" size={28} />
              </div>
              <div className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white drop-shadow">
                #{String(post.id).padStart(3, "0")}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
