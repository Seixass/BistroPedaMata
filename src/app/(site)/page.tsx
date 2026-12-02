import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Tape } from "@/components/Tape";
import { Concept } from "@/components/Concept";
import { MenuSection } from "@/components/MenuSection";
import { Ambience } from "@/components/Ambience";
import { Events } from "@/components/Events";
import { Promos } from "@/components/Promos";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";
import { StickyCTA } from "@/components/StickyCTA";
import { dishTape } from "@/data/site";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="relative z-10 -mt-10 -mb-10 overflow-hidden py-10">
          <Tape
            items={dishTape}
            tilt={-2}
            base={60}
            className="bg-lustre py-4 text-folha shadow-[0_20px_60px_-20px_rgb(0_0_0/0.8)]"
            itemClassName="font-display text-3xl font-medium italic sm:text-5xl"
          />
        </div>
        <Concept />
        <MenuSection />
        <Ambience />
        <Events />
        <Promos />
        <Location />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
