import Image from "next/image";
import { HiPlay } from "react-icons/hi2";
import { pic } from "@/lib/images";

const STORIES = [
  { couple: "Aslı & Burak", venue: "Esma Sultan Yalısı", year: "2025", seed: "asli-burak" },
  { couple: "Selin & Mert", venue: "Hillside Beach Club", year: "2025", seed: "selin-mert" },
  { couple: "Deniz & Kaan", venue: "Sait Halim Paşa Yalısı", year: "2024", seed: "deniz-kaan" },
  { couple: "Ece & Tolga", venue: "Lacivert Restaurant", year: "2024", seed: "ece-tolga" },
  { couple: "Cem & Naz", venue: "D-Maris Bay", year: "2024", seed: "cem-naz" },
  { couple: "İrem & Onur", venue: "Müzedechanga", year: "2023", seed: "irem-onur" },
];

export default function WeddingPortfolio() {
  return (
    <div>
      <section className="border-b border-wedding-border">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <span className="text-xs uppercase tracking-[0.3em] text-wedding-muted-foreground">
            Portföy
          </span>
          <h1 className="mt-6 max-w-3xl font-display text-5xl italic font-medium leading-[1.05] md:text-7xl">
            Anlattığımız
            <br />
            <span className="text-wedding-accent">aşk hikayeleri.</span>
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STORIES.map((s) => (
            <article
              key={s.couple}
              className="group overflow-hidden rounded-3xl border border-wedding-border bg-wedding-muted/40"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-wedding-muted">
                <Image
                  src={pic(s.seed, 800, 1000)}
                  alt={s.couple}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wedding-foreground/40 to-transparent opacity-60 transition-opacity group-hover:opacity-90" />
                <button
                  aria-label="Hikayeyi izle"
                  className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-wedding-background/90 text-wedding-foreground transition-transform group-hover:scale-110"
                >
                  <HiPlay size={18} />
                </button>
              </div>
              <div className="p-6">
                <div className="font-display text-2xl italic font-medium">
                  {s.couple}
                </div>
                <div className="mt-2 text-sm text-wedding-muted-foreground">
                  {s.venue} · {s.year}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
