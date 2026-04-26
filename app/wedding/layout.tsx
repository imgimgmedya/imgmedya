import type { Metadata } from "next";
import { WeddingNav } from "@/components/wedding/WeddingNav";
import { WeddingFooter } from "@/components/wedding/WeddingFooter";
import { WeddingBodyTheme } from "@/components/wedding/WeddingBodyTheme";
import { SmoothScroll } from "@/components/shared/SmoothScroll";
import { ScrollProgress } from "@/components/shared/ScrollProgress";
import { PageTransition } from "@/components/shared/PageTransition";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { CookieBanner } from "@/components/shared/CookieBanner";

export const metadata: Metadata = {
  title: {
    default: "IMG Wedding — Hayatınızın en özel günü",
    template: "%s · IMG Wedding",
  },
  description:
    "Düğün gününüzü sinema diliyle anlatan modern düğün hikayeleri. IMG Medya'nın özel etkinlikler markası.",
};

export default function WeddingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-wedding-background text-wedding-foreground">
      <WeddingBodyTheme />
      <SmoothScroll />
      <ScrollProgress />
      <PageTransition />
      <WeddingNav />
      <main className="pt-24">{children}</main>
      <WeddingFooter />
      <WhatsAppButton />
      <CookieBanner />
    </div>
  );
}
