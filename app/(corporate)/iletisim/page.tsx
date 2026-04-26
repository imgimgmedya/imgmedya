import type { Metadata } from "next";
import Image from "next/image";
import { FaInstagram, FaWhatsapp, FaLinkedin, FaYoutube } from "react-icons/fa6";
import { HiOutlineMapPin, HiOutlinePhone, HiOutlineEnvelope } from "react-icons/hi2";
import { SITE } from "@/lib/constants";
import { pic } from "@/lib/images";

export const metadata: Metadata = {
  title: "İletişim",
  description: "IMG Medya ile iletişime geçin.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            İletişim
          </span>
          <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
            Bir kahve, bir brief.
            <br />
            <span className="italic text-muted-foreground">Tanışalım.</span>
          </h1>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:px-10">
        <div className="space-y-10">
          <Item
            icon={<HiOutlineMapPin />}
            label="Stüdyo"
            value={SITE.address}
          />
          <Item
            icon={<HiOutlineEnvelope />}
            label="E-posta"
            value={SITE.email}
            href={`mailto:${SITE.email}`}
          />
          <Item
            icon={<HiOutlinePhone />}
            label="Telefon"
            value={SITE.phone}
            href={`tel:${SITE.phone.replace(/\s/g, "")}`}
          />

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Sosyal
            </div>
            <div className="mt-4 flex gap-3">
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href={SITE.social.youtube}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-border">
          <div className="relative aspect-[4/5] w-full bg-muted">
            <Image
              src={pic("imgmedya-studio-istanbul", 800, 1000)}
              alt="IMG Medya Stüdyo"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-border bg-background/90 p-5 backdrop-blur">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Stüdyo
              </div>
              <div className="mt-2 font-display text-xl font-semibold">
                {SITE.address}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Item({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <>
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-xl text-accent">
        {icon}
      </div>
      <div>
        <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          {label}
        </div>
        <div className="mt-1 font-display text-lg font-medium">{value}</div>
      </div>
    </>
  );
  return href ? (
    <a href={href} className="flex items-center gap-5">
      {inner}
    </a>
  ) : (
    <div className="flex items-center gap-5">{inner}</div>
  );
}
