import Link from "next/link";
import type { Metadata } from "next";
import { HiArrowUpRight } from "react-icons/hi2";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Hizmetler",
  description:
    "Reklam çekimi, tanıtım filmi, organizasyon çekimi ve röportaj prodüksiyonları.",
};

export default function ServicesIndex() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="max-w-3xl">
        <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Hizmetler
        </span>
        <h1 className="mt-4 font-display text-5xl font-semibold leading-tight md:text-6xl">
          Sinematik medya prodüksiyonu, baştan sona.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Markanızın hedefine uygun, modüler hizmet paketleri. Her projeye
          özgün bir konsept, deneyimli bir ekip ve titiz bir teslim süreci.
        </p>
      </div>

      <div className="mt-16 space-y-3">
        {SERVICES.map((service, idx) => (
          <Link
            key={service.slug}
            href={`/hizmetler/${service.slug}`}
            className="group flex items-center justify-between gap-6 rounded-3xl border border-border bg-muted/30 p-8 transition-all hover:border-accent/40 hover:bg-muted/60"
          >
            <div className="flex items-start gap-6">
              <span className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
                0{idx + 1}
              </span>
              <div>
                <h2 className="font-display text-3xl font-semibold md:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                  {service.short}
                </p>
              </div>
            </div>
            <HiArrowUpRight className="hidden text-3xl text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent md:block" />
          </Link>
        ))}
      </div>
    </div>
  );
}
