// The landing page. Each section lives in its own file in src/components/sections,
// so you can find and edit one part of the page without touching the rest.

import Header from "@/components/Header";
import MobileActionBar from "@/components/MobileActionBar";
import Hero from "@/components/sections/Hero";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import HighlightsTower from "@/components/sections/HighlightsTower";
import AmenitiesDayNight from "@/components/sections/AmenitiesDayNight";
import GalleryMosaic from "@/components/sections/GalleryMosaic";
import LocationAdvantages from "@/components/sections/LocationAdvantages";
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
          {/* FloorPlansUnits removed on request; file kept */}
          <LocationAdvantages />
          {/* InvestmentPinned ("A front-row address to West Hyderabad's growth") removed on request; file kept */}
          {/* LeadFormLightsOn (contact section) removed on request; file kept. Enquiries go through the pop-up */}
        </div>
      </main>
      <FooterTidy />
      <BrochureButton />
      <MobileActionBar />
    </>
  );
}

