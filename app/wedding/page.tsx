import Image from "next/image";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";
import { WEDDING } from "@/lib/constants";
import { pic } from "@/lib/images";

const MOMENTS = [
  { title: "Söz", year: "2025", seed: "wedding-soz" },
  { title: "Nikah", year: "2025", seed: "wedding-nikah" },
  { title: "After-Party", year: "2024", seed: "wedding-afterparty" },
  { title: "Save the Date", year: "2026", seed: "wedding-savethedate" },
];

export default function WeddingHome() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(194,149,107,0.18),transparent_55%)]" />
        </div>
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-24 text-center md:pt-24 md:pb-32">
          <span className="text-xs uppercase tracking-[0.4em] text-wedding-muted-foreground">
            IMG Wedding
          </span>
          <h1 className="mt-8 font-display text-5xl italic font-medium leading-[1.05] text-wedding-foreground md:text-7xl lg:text-8xl">
            Bir günü değil,
            <br />
            bir hayatı{" "}
            <span className="not-italic text-wedding-accent">anlatıyoruz.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-wedding-muted-foreground md:text-lg">
            {WEDDING.tagline}. Sinema diliyle çekilmiş, kalpten kurgulanmış
            modern düğün hikayeleri.
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/wedding/iletisim"
              className="group inline-flex items-center gap-2 rounded-full bg-wedding-accent px-8 py-4 text-sm font-medium text-white transition-transform hover:scale-105"
            >
              Tarihinizi Saklayalım
              <HiArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/wedding/portfoy"
              className="rounded-full border border-wedding-border bg-wedding-background/60 px-8 py-4 text-sm font-medium text-wedding-foreground"
            >
              Hikayeleri İzle
            </Link>
          </div>
        </div>
      </section>

      {/* Moments grid */}
      <section className="border-t border-wedding-border bg-wedding-background py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl text-center mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] text-wedding-muted-foreground">
              Anlar
            </span>
            <h2 className="mt-4 font-display text-4xl italic font-medium md:text-5xl">
              Düğününüzün her an'ı için.
            </h2>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MOMENTS.map((m) => (
              <article
                key={m.title}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-wedding-muted"
              >
                <Image
                  src={pic(m.seed, 600, 800)}
                  alt={m.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wedding-foreground/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-white/80">
                    {m.year}
                  </div>
                  <div className="mt-1 font-display text-3xl italic font-medium text-white">
                    {m.title}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quote / philosophy */}
      <section className="border-t border-wedding-border bg-wedding-muted/40 py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
          <div className="font-display text-7xl leading-none text-wedding-accent">
            "
          </div>
          <p className="mt-4 font-display text-3xl italic leading-snug text-wedding-foreground md:text-4xl">
            Düğün, iki insanın hayatının kavşağıdır. Biz o kavşağa duran
            kameralar değil; içinden geçen, dokunduran, hatırlatan
            hikayecileriz.
          </p>
          <div className="mt-10 inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-wedding-muted-foreground">
            <span className="h-px w-8 bg-wedding-accent" />
            Yönetmen Notu
            <span className="h-px w-8 bg-wedding-accent" />
          </div>
        </div>
      </section>

      {/* Process / Packages teaser */}
      <section className="border-t border-wedding-border bg-wedding-background py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-wedding-muted-foreground">
                Paketler
              </span>
              <h2 className="mt-4 font-display text-4xl italic font-medium md:text-5xl">
                Her hikayeye uygun
                <br />
                bir paket.
              </h2>
              <p className="mt-6 max-w-md text-base text-wedding-muted-foreground">
                Klasikten sinematik premium prodüksiyona kadar 3 farklı pakette,
                fotoğraf ve video çekimini birlikte sunuyoruz.
              </p>
              <Link
                href="/wedding/paketler"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-wedding-foreground px-7 py-3.5 text-sm font-medium text-wedding-background transition-transform hover:scale-105"
              >
                Paketleri İncele
                <HiArrowRight />
              </Link>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-wedding-muted">
                <Image
                  src={pic("wedding-package-feature", 800, 1000)}
                  alt="Sinematik Paket"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-6 left-6 rounded-2xl bg-wedding-background/90 px-5 py-4 backdrop-blur shadow-xl">
                <div className="text-[10px] uppercase tracking-[0.3em] text-wedding-muted-foreground">
                  En çok tercih edilen
                </div>
                <div className="mt-1 font-display text-xl italic font-medium">
                  Sinematik Paket
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
