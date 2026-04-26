import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { HiArrowUpRight } from "react-icons/hi2";
import { pic } from "@/lib/images";

export const metadata: Metadata = {
  title: "Blog",
  description: "Prodüksiyon kültürü, set notları ve sektör analizleri.",
};

const POSTS = [
  {
    slug: "ai-destekli-reklam-prodüksiyonu",
    title: "AI Destekli Reklam Prodüksiyonu: 2026'da Neredeyiz?",
    excerpt:
      "Kling, Runway ve Sora gibi araçlar reklam üretiminin sınırlarını yeniden çiziyor. Stüdyomuzdaki uygulama notları.",
    date: "2026-04-12",
    tag: "AI",
  },
  {
    slug: "fuar-cekiminde-canli-yayin",
    title: "Fuar Çekiminde Canlı Yayın Stratejisi",
    excerpt:
      "Bir fuar etkinliğini sosyal medyaya nasıl gerçek zamanlı taşıyabiliriz? 5 maddede pratik yol haritası.",
    date: "2026-03-04",
    tag: "Organizasyon",
  },
  {
    slug: "9-16-formatinda-sinema",
    title: "9:16 Formatında Sinema: Yeni Bir Dil",
    excerpt:
      "Mobil odaklı bir nesil için dikey kompozisyon ve ritm. Reels'ten reklam filmine geçişin pratik notları.",
    date: "2026-02-18",
    tag: "Sinematografi",
  },
  {
    slug: "roportajda-ses-tasarimi",
    title: "Röportajda Ses Tasarımının Gücü",
    excerpt:
      "İyi bir röportajı, görüntüden çok ses ayakta tutar. Stüdyomuzdaki ses kayıt rutini.",
    date: "2026-01-25",
    tag: "Ses",
  },
];

export default function BlogPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Blog
          </span>
          <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
            Set notları, prodüksiyon kültürü.
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="divide-y divide-border">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col gap-6 py-10 transition-colors hover:bg-muted/20 md:flex-row md:items-center md:justify-between md:gap-12 md:px-4"
            >
              <div className="relative aspect-[4/3] w-full flex-shrink-0 overflow-hidden rounded-2xl bg-muted md:aspect-[3/2] md:w-72">
                <Image
                  src={pic(post.slug, 600, 400)}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 288px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="rounded-full border border-border px-3 py-1">
                    {post.tag}
                  </span>
                  <time>{new Date(post.date).toLocaleDateString("tr-TR")}</time>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold transition-colors group-hover:text-accent md:text-3xl">
                  {post.title}
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
                  {post.excerpt}
                </p>
              </div>
              <HiArrowUpRight className="hidden text-2xl text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent md:block" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
