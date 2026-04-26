import Link from "next/link";
import { HiCheck } from "react-icons/hi2";

const PACKAGES = [
  {
    name: "Klasik",
    price: "65.000 ₺",
    desc: "Düğününüzün tüm önemli anlarını sade ve zarif bir dille kaydeden temel paket.",
    features: [
      "1 fotoğrafçı + 1 kameraman",
      "Hazırlık → After Party (8 saat)",
      "Renk düzenlenmiş 300+ fotoğraf",
      "5 dk highlight video",
      "Online galeri teslimi",
    ],
    featured: false,
  },
  {
    name: "Sinematik",
    price: "120.000 ₺",
    desc: "Sinema diliyle anlatılan, ritim ve duyguya odaklı premium prodüksiyon.",
    features: [
      "2 fotoğrafçı + 2 kameraman",
      "Save the Date çekimi (1 gün)",
      "Tam gün düğün çekimi (12 saat)",
      "Renk düzenlenmiş 600+ fotoğraf",
      "8 dk sinematik düğün filmi",
      "1 dk teaser (sosyal medya)",
      "Online galeri + USB albüm",
    ],
    featured: true,
  },
  {
    name: "Belgesel",
    price: "200.000 ₺",
    desc: "Çok kameralı belgesel anlatımıyla düğününüzün her perspektifi.",
    features: [
      "3 fotoğrafçı + 3 kameraman + drone",
      "Save the Date + nikah + düğün",
      "1.000+ fotoğraf (renk + B&W)",
      "15 dk belgesel düğün filmi",
      "Tüm ham röportaj kayıtları",
      "Premium albüm + dijital arşiv",
      "Yıldönümü mini çekim hediye",
    ],
    featured: false,
  },
];

export default function WeddingPackages() {
  return (
    <div>
      <section className="border-b border-wedding-border">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <span className="text-xs uppercase tracking-[0.3em] text-wedding-muted-foreground">
            Paketler
          </span>
          <h1 className="mt-6 max-w-3xl font-display text-5xl italic font-medium leading-[1.05] md:text-7xl">
            Hayalinizdeki güne göre,
            <br />
            <span className="text-wedding-accent">size özel.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-wedding-muted-foreground">
            Her paketi ihtiyaçlarınıza göre özelleştirebiliriz. Aşağıdaki
            fiyatlar başlangıç ücretleridir.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.name}
              className={`relative flex flex-col rounded-3xl border p-8 ${
                pkg.featured
                  ? "border-wedding-accent bg-wedding-foreground text-wedding-background shadow-2xl lg:scale-[1.02]"
                  : "border-wedding-border bg-wedding-background"
              }`}
            >
              {pkg.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-wedding-accent px-4 py-1 text-[10px] uppercase tracking-[0.3em] text-white">
                  En Popüler
                </span>
              )}

              <div>
                <h3 className="font-display text-3xl italic font-medium">
                  {pkg.name}
                </h3>
                <p
                  className={`mt-3 text-sm ${
                    pkg.featured
                      ? "text-wedding-background/70"
                      : "text-wedding-muted-foreground"
                  }`}
                >
                  {pkg.desc}
                </p>
              </div>

              <div className="mt-8">
                <div className="font-display text-4xl font-semibold">
                  {pkg.price}
                </div>
                <div
                  className={`text-xs ${
                    pkg.featured
                      ? "text-wedding-background/60"
                      : "text-wedding-muted-foreground"
                  }`}
                >
                  başlangıç fiyatı
                </div>
              </div>

              <ul className="mt-8 flex-1 space-y-3">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span
                      className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${
                        pkg.featured
                          ? "bg-wedding-accent text-white"
                          : "bg-wedding-muted text-wedding-accent"
                      }`}
                    >
                      <HiCheck size={12} />
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/wedding/iletisim"
                className={`mt-10 block rounded-full py-3.5 text-center text-sm font-medium transition-transform hover:scale-[1.02] ${
                  pkg.featured
                    ? "bg-wedding-accent text-white"
                    : "bg-wedding-foreground text-wedding-background"
                }`}
              >
                Bu Paketi Seç
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
