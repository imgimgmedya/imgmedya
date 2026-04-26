import type { Metadata } from "next";
import Image from "next/image";
import { SITE } from "@/lib/constants";
import { pic } from "@/lib/images";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "IMG Medya — sinematik prodüksiyon stüdyosu.",
};

const VALUES = [
  {
    title: "Hikaye Önce",
    desc: "Her projeye, anlatılacak doğru hikayeyi bulmakla başlarız.",
  },
  {
    title: "Sinema Kalitesi",
    desc: "Reklamdan röportaja her formatta sinema disiplini.",
  },
  {
    title: "Yenilikçi Üretim",
    desc: "AI destekli iş akışları ile daha hızlı, daha çeşitli üretim.",
  },
  {
    title: "Şeffaf Süreç",
    desc: "Brief'ten teslime kadar her adım birlikte planlanır.",
  },
];

const TEAM = [
  { name: "Emre Koçak", role: "Kurucu / Yönetmen", seed: "emre-portrait" },
  { name: "Ayşe Demir", role: "Yapım Direktörü", seed: "ayse-portrait" },
  { name: "Burak Şahin", role: "Görüntü Yönetmeni", seed: "burak-portrait" },
  { name: "Selin Tekin", role: "Post-Prodüksiyon", seed: "selin-portrait" },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Hakkımızda
          </span>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
            Hikayelerin{" "}
            <span className="italic text-muted-foreground">peşindeyiz.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
            {SITE.name}, on yılı aşkın süredir Türkiye'nin önde gelen markaları
            için sinematik prodüksiyonlar üretiyor. Reklam, tanıtım,
            organizasyon ve röportaj alanında uzmanlaşmış multidisipliner bir
            stüdyoyuz.
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-muted/20 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Değerlerimiz
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">
              Bizi biz yapan ilkeler.
            </h2>
          </div>
          <div className="mt-12 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-background p-8">
                <h3 className="font-display text-xl font-semibold">{v.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Ekip
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">
              Set arkasındaki yüzler.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m) => (
              <div
                key={m.name}
                className="group overflow-hidden rounded-2xl border border-border bg-muted/30"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
                  <Image
                    src={pic(m.seed, 600, 800)}
                    alt={m.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                </div>
                <div className="p-5">
                  <div className="font-display text-lg font-semibold">{m.name}</div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {m.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
