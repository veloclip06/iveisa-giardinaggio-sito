import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBarSection } from "@/components/sections/TrustBarSection";
import { ProblemaSection } from "@/components/sections/ProblemaSection";
import { ServiziSection } from "@/components/sections/ServiziSection";
import { ManutenzioneSection } from "@/components/sections/ManutenzioneSection";
import { SecondeCaseSection } from "@/components/sections/SecondeCaseSection";
import { ComeFunzionaSection } from "@/components/sections/ComeFunzionaSection";
import { GalleriaSection } from "@/components/sections/GalleriaSection";
import { RecensioniSection } from "@/components/sections/RecensioniSection";
import { ZonaSection } from "@/components/sections/ZonaSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaFinaleSection } from "@/components/sections/CtaFinaleSection";
import { SiteHead } from "@/components/layout/SiteHead";

export function HomePage() {
  return (
    <>
      <SiteHead />
      <main id="top">
        <HeroSection />
        <TrustBarSection />
        <ProblemaSection />
        <ServiziSection />
        <ManutenzioneSection />
        <SecondeCaseSection />
        <ComeFunzionaSection />
        <GalleriaSection />
        <RecensioniSection />
        <ZonaSection />
        <FaqSection />
        <CtaFinaleSection />
      </main>
    </>
  );
}