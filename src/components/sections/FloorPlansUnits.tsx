"use client";

import { useState } from "react";
import Image from "next/image";
import { DownloadSimple, LockSimple } from "@phosphor-icons/react";
import { openBrochurePopup } from "@/components/BrochureButton";

/*
  Floor plans: ALWAYS GATED. Visitors never see the real plans on the page, not even after
  sending an enquiry; the plans are in the brochure, which they can download once they have
  sent an enquiry (thank-you page, /api/brochure).

  - Tower buttons switch between the two towers (A and B).
  - Each tower shows only a tiny, heavily blurred preview (public/floor-plans/tower-*-preview.webp;
    PLACEHOLDER: blurred stock photos until the real 19 plans arrive).
  - Hovering the plan (or focusing its button with the keyboard) shows a "Download floor plan"
    button that opens the brochure pop-up with the enquiry form (BrochureButton.tsx). On
    touch screens and on the mobile layout (no hover there), the button is always shown.
*/

const towerNames = ["Tower A", "Tower B"];

export default function FloorPlansUnits() {
  const [activeIndex, setActiveIndex] = useState(0);
  const letter = "ab"[activeIndex];

  return (
    <section id="floor-plans" className="bg-night py-16 text-sand md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-sm tracking-[0.2em] text-rose uppercase">
          Floor plans
        </p>
        {/* One line on phones: the font shrinks with the screen width (never above 30px) */}
        <h2 className="font-display text-3xl leading-tight md:text-5xl max-sm:text-[min(1.875rem,calc((100vw-2rem)/18.4))] max-md:whitespace-nowrap">
          SPACE THAT FITS YOUR WAY OF LIVING
        </h2>
        <p className="mt-5 max-w-[60ch] leading-relaxed text-sand/75">
          Explore residences from 2,450 to 5,520 sq. ft. across two towers. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
        </p>

        {/* Tower buttons: two equal buttons on one line on phones */}
        <div
          role="tablist"
          aria-label="Towers"
          className="mt-8 grid grid-cols-2 gap-2 md:mt-10 md:flex md:flex-wrap"
        >
          {towerNames.map((name, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`border px-1 py-2.5 text-sm whitespace-nowrap transition-colors md:px-5 ${
                  isActive
                    ? "border-rose bg-rose text-night"
                    : "border-sand/25 text-sand/80 hover:border-sand/60 hover:text-sand"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        {/* Blurred plan, full width */}
        <div className="group relative mt-6 aspect-[3300/2250] md:mt-8 overflow-hidden border border-sand/10">
          <Image
            key={letter}
            src={`/floor-plans/tower-${letter}-preview.webp`}
            alt=""
            fill
            sizes="(min-width: 768px) 480px, 100vw"
            className="scale-105 object-contain blur-md"
          />

          {/* Darkens a little more on hover, behind the button */}
          <div className="absolute inset-0 bg-night/30 transition-colors duration-500 group-hover:bg-night/55" />

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-4 text-center">
            <LockSimple size={44} weight="light" className="text-rose" />
            <button
              type="button"
              onClick={openBrochurePopup}
              aria-haspopup="dialog"
              className="inline-flex items-center gap-2 bg-rose px-7 py-4 text-sm font-medium text-night shadow-[0_16px_40px_rgb(0_0_0/0.35)] transition duration-500 ease-out hover:bg-sand active:scale-[0.98] md:pointer-fine:translate-y-3 md:pointer-fine:opacity-0 md:pointer-fine:group-hover:translate-y-0 md:pointer-fine:group-hover:opacity-100 md:pointer-fine:focus-visible:translate-y-0 md:pointer-fine:focus-visible:opacity-100"
            >
              <DownloadSimple size={18} />
              Download floor plan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
