import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";
import { SITE } from "@/lib/constants";
import { pic } from "@/lib/images";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "IMG Medya — marka mimarisi ve sinematik yapımı tek çatı altında birleştiren İstanbul stüdyosu.",
};

const PRINCIPLES = [
  {
    n: "I",
    title: "Strateji öncedir.",
    desc: "Kamera açılmadan önce kurulan mimari, kampanya boyunca tutarlılığı taşır. İcra ancak bu temel üzerinde anlam kazanır.",
  },
  {
    n: "II",
    title: "Yapı kalıcıdır.",
    desc: "Bir reklam filmi geçer; marka mimarisi kalır. Her işimiz yıllarca dayanacak şekilde tasarlanır.",
  },
  {
    n: "III",
    title: "İcra zanaattır.",
    desc: "Sinema kalitesi pazarlık konusu değildir. 4K/6K kamera, profesyonel ses, titiz post-prodüksiyon — istisnasız.",
  },
  {
    n: "IV",
    title: "Optimizasyon süreklidir.",
    desc: "İçerik teslimle bitmez. Performans verisi ve AI destekli varyasyon ile kanal bazında sürekli iyileşir.",
  },
];

const FRAMEWORK = [
  { n: "01", title: "Strateji & Brief" },
  { n: "02", title: "Konsept & Storyboard" },
  { n: "03", title: "Prodüksiyon" },
  { n: "04", title: "Post & Teslimat" },
  { n: "05", title: "Yayın & AI Optimizasyon" },
];

const TEAM = [
  { name: "Emre Koçak", role: "Kurucu · Marka Stratejisti", seed: "emre-portrait" },
  { name: "Ayşe Demir", role: "Yapım Direktörü", seed: "ayse-portrait" },
  { name: "Burak Şahin", role: "Görüntü Yönetmeni · DOP", seed: "burak-portrait" },
  { name: "Selin Tekin", role: "Post & AI Optimizasyon", seed: "selin-portrait" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero — declarative, weighty */}
      <section className="relative border-b border-border overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse at 80% 20%, rgba(77,99,216,0.18), transparent 55%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl items-end gap-12 px-6 py-24 md:py-32 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:px-10">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
              Hakkımızda · Studio
            </span>
            <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl lg:text-[5.5rem]">
              Marka mimarları,
              <br />
              sonra yönetmenler.
            </h1>
          </div>

          <div className="flex flex-col gap-6">
            <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
              {SITE.name}, marka stratejisini ve sinematik yapımı aynı çatı
              altında birleştiren İstanbul merkezli bir stüdyodur.
              Çalıştığımız her marka için önce yapıyı kurar, sonra kamerayı
              açarız.
            </p>
            <div className="grid grid-cols-3 gap-6 border-t border-border pt-6">
              <Stat n="12" label="Yıl" />
              <Stat n="180+" label="Proje" />
              <Stat n="60+" label="Marka" />
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto — single statement */}
      <section className="border-b border-border bg-muted/20 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-light">
            Manifesto
          </span>
          <p className="mt-8 max-w-5xl font-display text-3xl font-semibold leading-[1.15] text-foreground md:text-4xl lg:text-5xl">
            Çoğu prodüksiyon firması kamerayı açar. Biz önce markanızı{" "}
            <span className="text-brand-light">inşa ederiz</span>. Sinematik
            anlatım — ancak güçlü bir mimari üzerinde — kalıcı olur.
          </p>
        </div>
      </section>

      {/* Principles */}
      <section className="border-b border-border bg-muted/20 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
              İlkeler
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Bizi biz yapan dört madde.
            </h2>
          </div>
          <div className="mt-16 grid gap-px bg-border md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <div key={p.n} className="bg-background p-8 md:p-10">
                <span className="font-display text-2xl font-semibold text-brand-light">
                  {p.n}
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold leading-tight">
                  {p.title}
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Framework */}
      <section className="border-b border-border py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
                Framework
              </span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
                Brief&apos;ten yayına, beş aşama.
              </h2>
            </div>
            <Link
              href="/hizmetler"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-border px-5 py-2.5 text-sm text-foreground transition-colors hover:border-brand/60 md:self-end"
            >
              Hizmetleri gör
              <HiArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <ol className="mt-16 grid gap-px bg-border md:grid-cols-3 lg:grid-cols-5">
            {FRAMEWORK.map((f) => (
              <li key={f.n} className="bg-background p-6 md:p-8">
                <span className="font-display text-3xl font-semibold text-brand-light">
                  {f.n}
                </span>
                <div className="mt-4 font-display text-base font-semibold leading-tight md:text-lg">
                  {f.title}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team — "Stüdyo" */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
              Stüdyo
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Stratejistler ve yapımcılar, aynı masada.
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
                    className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                </div>
                <div className="p-5">
                  <div className="font-display text-lg font-semibold">
                    {m.name}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {m.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-muted/20 py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <h2 className="font-display text-3xl font-semibold leading-tight md:text-5xl">
            Brief&apos;inizden başlayalım.
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted-foreground">
            Markanızı inşa etmek ve sinema diliyle anlatmak üzere bir
            görüşmeye davet ediyoruz. Önce strateji, sonra kamera.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/teklif-al"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-accent-foreground transition-transform hover:scale-105"
            >
              Projenize Başlayalım
              <HiArrowRight />
            </Link>
            <Link
              href="/iletisim"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-brand/60"
            >
              İletişime geç
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl font-semibold tabular-nums text-foreground md:text-4xl">
        {n}
      </div>
      <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
