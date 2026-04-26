import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { CookieBanner } from "@/components/shared/CookieBanner";
import { SmoothScroll } from "@/components/shared/SmoothScroll";
import { ScrollProgress } from "@/components/shared/ScrollProgress";
import { CursorFollower } from "@/components/shared/CursorFollower";
import { PageTransition } from "@/components/shared/PageTransition";
import { IntroSequence } from "@/components/shared/IntroSequence";

export default function CorporateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <IntroSequence />
      <SmoothScroll />
      <ScrollProgress />
      <CursorFollower />
      <PageTransition />
      <Navbar />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
      <WhatsAppButton />
      <CookieBanner />
    </>
  );
}
