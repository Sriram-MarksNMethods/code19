// The landing page. Each section lives in its own file in src/components/sections,
// so you can find and edit one part of the page without touching the rest.

import Header from "@/components/Header";
import MobileActionBar from "@/components/MobileActionBar";
import Hero from "@/components/sections/Hero";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import HighlightsTower from "@/components/sections/HighlightsTower";
import AmenitiesDayNight from "@/components/sections/AmenitiesDayNight";
import GalleryMosaic from "@/components/sections/GalleryMosaic";
import FloorPlansUnits from "@/components/sections/FloorPlansUnits";
import LocationAdvantages from "@/components/sections/LocationAdvantages";
import InvestmentPinned from "@/components/sections/InvestmentPinned";
import LeadFormLightsOn from "@/components/sections/LeadFormLightsOn";
import FooterTidy from "@/components/sections/FooterTidy";
import BrochureButton from "@/components/BrochureButton";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {/* "relative z-10 bg-sand": these sections slide up over the pinned hero scene */}
        <div className="relative z-10 bg-sand">
          <WhyChooseUs />
          <HighlightsTower />
          <AmenitiesDayNight />
          <GalleryMosaic />
          <FloorPlansUnits />
          <LocationAdvantages />
          <InvestmentPinned />
          <LeadFormLightsOn />
        </div>
      </main>
      <FooterTidy />
      <BrochureButton />
      <MobileActionBar />
    </>
  );
}

