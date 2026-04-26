"use client";

const BRANDS = [
  "NUVA", "BOSCH", "ASELSAN", "BIM", "TURKCELL", "VAKIFBANK",
  "GARANTI BBVA", "MERCEDES", "ANADOLU SİGORTA", "ARÇELİK", "VESTEL", "TUSAŞ",
];

export function Brands() {
  const row = [...BRANDS, ...BRANDS];

  return (
    <section className="border-t border-border bg-background py-16">
      <p className="text-center text-xs uppercase tracking-[0.25em] text-muted-foreground">
        Birlikte üretiyoruz
      </p>

      <div
        className="group relative mt-10 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-12 group-hover:[animation-play-state:paused]">
          {row.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="flex-shrink-0 font-display text-2xl font-semibold tracking-[0.2em] text-muted-foreground/60 transition-colors hover:text-foreground"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
