import Link from "next/link";
import { FaInstagram, FaYoutube, FaLinkedin, FaBehance } from "react-icons/fa6";
import { NAV_LINKS, SITE, SERVICES } from "@/lib/constants";
import logo from "@/data/logo.png";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-4 lg:px-10">
        <div className="lg:col-span-2 max-w-md">
          <Link
            href="/"
            aria-label={SITE.name}
            className="mb-6 inline-flex items-center"
          >
            <img
              src={logo.src}
              width={logo.width}
              height={logo.height}
              alt={SITE.name}
              style={{ filter: "brightness(0) invert(1)" }}
              className="h-20 w-auto"
            />
          </Link>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {SITE.description}
          </p>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={SITE.social.instagram}
              aria-label="Instagram"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground hover:border-foreground"
            >
              <FaInstagram size={16} />
            </a>
            <a
              href={SITE.social.youtube}
              aria-label="YouTube"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground hover:border-foreground"
            >
              <FaYoutube size={16} />
            </a>
            <a
              href={SITE.social.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground hover:border-foreground"
            >
              <FaLinkedin size={16} />
            </a>
            <a
              href={SITE.social.behance}
              aria-label="Behance"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground hover:border-foreground"
            >
              <FaBehance size={16} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Site Haritası
          </h3>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-foreground/80 hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/wedding"
                className="text-foreground/80 hover:text-foreground transition-colors"
              >
                Wedding
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Hizmetler
          </h3>
          <ul className="space-y-2 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/hizmetler/${s.slug}`}
                  className="text-foreground/80 hover:text-foreground transition-colors"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Tüm hakları saklıdır.
          </p>
          <p className="flex items-center gap-4">
            <a href={`mailto:${SITE.email}`} className="hover:text-foreground">
              {SITE.email}
            </a>
            <span className="text-border">·</span>
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-foreground">
              {SITE.phone}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
