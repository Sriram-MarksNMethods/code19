"use client";

import ScrollLitText from "@/components/ScrollLitText";
import { openBrochurePopup } from "@/components/BrochureButton";
import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
        {/*
          Heading (same size as every section heading), then the story in large text whose
          words light up as you scroll (ScrollLitText).
        */}
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <h2 className="font-display text-3xl leading-tight text-night md:text-5xl lg:col-span-12">
            A DIFFERENT SHADE OF CITY LIVING
          </h2>
          <div className="lg:col-span-10">
            <ScrollLitText
              text="A promise of progress in Neopolis. Two towers rise 57 floors on 4 acres. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
              className="text-xl leading-[1.3] font-medium tracking-tight text-night md:text-3xl lg:text-4xl"
            />
            {/* Opens the enquiry pop-up (the contact section was removed on request) */}
            <button
              type="button"
              onClick={openBrochurePopup}
              aria-haspopup="dialog"
              // Filled navy on the mobile layout; an outline that fills on hover from tablets up
              className="mt-10 inline-block border border-night px-6 py-3 text-sm font-medium text-night transition hover:bg-night hover:text-sand active:scale-[0.98] max-md:bg-night max-md:text-sand"
            >
              Book a Site Visit
            </button>
          </div>
        </div>

        {/*
          PLACEHOLDER photo (ChatGPT-generated stand-in) until the client's film or render arrives.
          Portrait crop on phones, wide from small tablets up.
        */}
        <Reveal className="relative mt-16 aspect-[4/5] overflow-hidden sm:aspect-video md:mt-24">
          <Image
            src="/images/gen/why-terrace-high.webp"
            alt="Sky terrace at dusk overlooking West Hyderabad"
            fill
            sizes="(min-width: 1440px) 1376px, 100vw"
            className="object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}

