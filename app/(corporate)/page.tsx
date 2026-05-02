import { Hero } from "@/components/corporate/Hero";
import { Brands } from "@/components/corporate/Brands";
import { ScrollReel } from "@/components/corporate/ScrollReel";
import { WordMark } from "@/components/corporate/WordMark";
import { Services } from "@/components/corporate/Services";
import { Process } from "@/components/corporate/Process";
import { OutcomeWall } from "@/components/corporate/OutcomeWall";
import { Instagram } from "@/components/corporate/Instagram";
import { Testimonials } from "@/components/corporate/Testimonials";
import { CtaBanner } from "@/components/corporate/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Brands />
      <ScrollReel />
      <WordMark />
      <Services />
      <OutcomeWall />
      <Process />
      <Instagram />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
