import { Hero } from "@/components/corporate/Hero";
import { Brands } from "@/components/corporate/Brands";
import { WordMark } from "@/components/corporate/WordMark";
import { Services } from "@/components/corporate/Services";
import { Process } from "@/components/corporate/Process";
import { DollySequence } from "@/components/corporate/DollySequence";
import { Instagram } from "@/components/corporate/Instagram";
import { Testimonials } from "@/components/corporate/Testimonials";
import { CtaBanner } from "@/components/corporate/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Brands />
      <WordMark />
      <Services />
      <DollySequence />
      <Process />
      <Instagram />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
