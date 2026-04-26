import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { HiCheck, HiArrowRight } from "react-icons/hi2";
import { SERVICES } from "@/lib/constants";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.short,
  };
}

export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const idx = SERVICES.findIndex((s) => s.slug === slug);
  const next = SERVICES[(idx + 1) % SERVICES.length];

  return (
    <article>
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <Link
            href="/hizmetler"
            className="text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground"
          >
            ← Tüm Hizmetler
          </Link>
          <h1 className="mt-8 font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            {service.short}
          </p>
        </div>
      </header>

      {/* Açıklama + checklist */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 lg:px-10">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Yaklaşımımız
          </span>
          <p className="mt-4 text-base leading-relaxed text-foreground/90">
            {service.description}
          </p>
        </div>
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Hizmet Kapsamı
          </span>
          <ul className="mt-6 space-y-3">
            {service.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <HiCheck size={12} />
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-muted/20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-center lg:px-10">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            {service.title} için bir teklif alalım.
          </h2>
          <Link
            href="/teklif-al"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-accent-foreground"
          >
            Teklif Al
            <HiArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Sıradaki */}
      <section className="border-t border-border bg-background">
        <Link
          href={`/hizmetler/${next.slug}`}
          className="group block px-6 py-16 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Sıradaki Hizmet
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-display text-4xl font-semibold transition-colors group-hover:text-accent md:text-6xl">
                {next.title}
              </span>
              <HiArrowRight className="text-3xl transition-transform group-hover:translate-x-2" />
            </div>
          </div>
        </Link>
      </section>
    </article>
  );
}
