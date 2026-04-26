import Link from "next/link";
import { FaInstagram, FaPinterest } from "react-icons/fa6";
import { WEDDING, SITE } from "@/lib/constants";

export function WeddingFooter() {
  return (
    <footer className="border-t border-wedding-border bg-wedding-muted/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3 lg:px-10">
        <div>
          <Link href="/wedding" className="font-display text-2xl italic font-medium">
            IMG <span className="text-wedding-accent">Wedding</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-wedding-muted-foreground">
            {WEDDING.description}
          </p>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.25em] text-wedding-muted-foreground">
            Sayfalar
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {WEDDING.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-wedding-foreground/80 hover:text-wedding-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/"
                className="text-wedding-muted-foreground hover:text-wedding-foreground"
              >
                Kurumsal Siteye Dön
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.25em] text-wedding-muted-foreground">
            İletişim
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-wedding-border text-wedding-muted-foreground hover:text-wedding-accent"
              aria-label="Instagram"
            >
              <FaInstagram size={14} />
            </a>
            <a
              href="#"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-wedding-border text-wedding-muted-foreground hover:text-wedding-accent"
              aria-label="Pinterest"
            >
              <FaPinterest size={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-wedding-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 text-xs text-wedding-muted-foreground lg:px-10">
          <p>© {new Date().getFullYear()} IMG Wedding · By {SITE.name}</p>
          <p className="italic font-display">"Bir günden bir hayata."</p>
        </div>
      </div>
    </footer>
  );
}
