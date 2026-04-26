"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HiMenu, HiX } from "react-icons/hi";
import { WEDDING } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function WeddingNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-wedding-background/85 backdrop-blur-xl border-b border-wedding-border"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/wedding" className="flex flex-col">
          <span className="font-display text-2xl italic font-medium text-wedding-foreground">
            IMG <span className="text-wedding-accent">Wedding</span>
          </span>
          <span className="-mt-1 text-[10px] uppercase tracking-[0.3em] text-wedding-muted-foreground">
            By IMG Medya
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {WEDDING.links.map((link) => {
            const active =
              link.href === "/wedding"
                ? pathname === "/wedding"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm transition-colors",
                  active
                    ? "text-wedding-foreground"
                    : "text-wedding-muted-foreground hover:text-wedding-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/"
            className="text-xs uppercase tracking-[0.2em] text-wedding-muted-foreground hover:text-wedding-foreground transition-colors"
          >
            Kurumsal
          </Link>
          <Link
            href="/wedding/iletisim"
            className="rounded-full bg-wedding-accent px-6 py-2.5 text-sm font-medium text-white transition-transform hover:scale-105"
          >
            Tanışalım
          </Link>
        </div>

        <button
          aria-label="Menüyü aç/kapat"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-wedding-border text-wedding-foreground"
        >
          {open ? <HiX size={20} /> : <HiMenu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden border-t border-wedding-border bg-wedding-background/95 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-1 px-6 py-6">
              {WEDDING.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-3 py-3 text-base text-wedding-foreground hover:bg-wedding-muted"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/"
                className="rounded-md px-3 py-3 text-base text-wedding-muted-foreground hover:bg-wedding-muted"
              >
                Kurumsal
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
