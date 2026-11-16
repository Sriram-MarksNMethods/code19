"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

/*
  Highlights: climbing the tower.

  How it works:
  - The climb area is 4 screens tall. Inside it, the towers and the facts are "sticky": they
    stay on screen while you scroll through that height.
  - `scrollYProgress` goes from 0 to 1 over that scroll. A glowing band sweeps up the
    tower with it, carrying a floor tag that counts from 1 to 57.
  - Each fact sits at its own height (first fact at the bottom). The fact the band has
    reached lights up, together with the thin line linking it to the tower.

  Layout:
  - Desktop (lg and up): the tower in the middle, facts alternating left and right.
  - Phones and tablets: the tower across the top, and only the reached fact below
    them, swapping as you climb.

  With "reduce motion" turned on nothing is locked: all facts are shown, with no band.
*/

// Facts from the CODE 19 panel of the Globus brochure (first one = bottom).
// Descriptions are lorem ipsum placeholders.
const facts = [
  { value: "4 Acres", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit" },
  { value: "2 Towers", text: "Tower A and Tower B. Sed do eiusmod tempor incididunt" },
  { value: "57 Floors", text: "Ut labore et dolore magna aliqua" },
  { value: "G+7 Clubhouse", text: "Ut enim ad minim veniam, quis nostrud exercitation" },
  { value: "2,450 – 5,520 Sq. Ft.", text: "Duis aute irure dolor in reprehenderit in voluptate" },
  { value: "2,65,000+ Sq. Ft.", text: "Of ultra-luxury amenities" },
];

// Height of each fact on the towers, from 86% (near the bottom) up to 14% (near the crowns).
// The band travels over the same range, so it reaches each fact exactly at its height.
const BOTTOM = 86;
const TOP = 14;
const factTop = (index: number) =>
  BOTTOM - (index * (BOTTOM - TOP)) / (facts.length - 1);

// The CODE 19 tower (transparent background). Its flat bottom fades into the page.
// - Desktop ("cropped"): the box is tall and narrow and shows only the middle 30% of the
//   render's width (the tower itself), with the facts placed against its edges.
// - Phones and tablets: the box is as wide as the screen; the render is as tall as the box
//   and centred on the tower (58% across the render), so the trees and road beside it carry
//   on to the screen edges instead of being cut off.
function Towers({ cropped = false }: { cropped?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_80%,transparent)]">
      <Image
        src="/images/code19-tower.png"
        alt="The 19 towers, 57 floors"
        width={1043}
        height={680}
        sizes={cropped ? "80vw" : "(min-width: 768px) 120vw, 200vw"}
        className={`absolute top-0 h-full w-auto max-w-none ${
          cropped
            ? "left-[-143%]"
            : // min-w keeps the render past both screen edges on wide tablets (object-cover keeps its shape)
              "left-1/2 min-w-[120%] -translate-x-[58%] object-cover object-top"
        }`}
      />
    </div>
  );
}

export default function HighlightsTower() {
  const climbRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: climbRef,
    offset: ["start start", "end end"],
  });

  const bandTop = useTransform(
    scrollYProgress,
    (p) => `${BOTTOM - (BOTTOM - TOP) * p}%`,
  );
  const floor = useTransform(
    scrollYProgress,
    (p) => `Floor ${1 + Math.round(p * 56)}`,
  );

  // Which fact the band is at (0 = bottom one)
  const [activeIndex, setActiveIndex] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActiveIndex(Math.round(p * (facts.length - 1)));
  });

  // The glowing band with the floor tag, sweeping up across the towers
  const band = !reduceMotion && (
    <motion.div
      className="pointer-events-none absolute inset-x-0 z-10 flex -translate-y-1/2 items-center justify-center"
      style={{ top: bandTop }}
      aria-hidden="true"
    >
      <div className="absolute inset-x-0 h-20 bg-[linear-gradient(to_bottom,transparent,rgb(190_146_136/0.45),transparent)]" />
      <div className="absolute inset-x-0 h-px bg-sand shadow-[0_0_10px_2px_rgb(244_235_228/0.9)]" />
      <motion.span className="relative rounded-full bg-night px-3 py-1 text-xs font-medium tracking-wide whitespace-nowrap text-sand shadow-lg sm:text-sm">
        {floor}
      </motion.span>
    </motion.div>
  );

  return (
    <section id="highlights" className="relative bg-sand pt-16 md:pt-32">
      <div className="mx-auto max-w-page px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl leading-tight text-night md:text-5xl">
          A NEW OUTLOOK ON HIGH-RISE LIVING
        </h2>
        <p className="mx-auto mt-5 max-w-[60ch] leading-relaxed text-ink/80">
          At 19, lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      <div ref={climbRef} className={reduceMotion ? "py-16" : "h-[400vh]"}>
        <div
          className={`mx-auto flex max-w-page items-center justify-center px-4 sm:px-6 lg:px-8 ${
            reduceMotion ? "" : "sticky top-0 h-screen pt-18"
          }`}
        >
          {/*
            ---------- Desktop: the tower in the middle, facts left and right ----------
            The tower box is tall and narrow (the tower only, see Towers); its height is capped by the
            screen height so it fits. The facts are positioned against its edges.
          */}
          <div className="relative hidden aspect-[313/680] h-[min(80vh,52rem)] lg:block">
            <Towers cropped />
            {band}

            {facts.map((fact, index) => {
              const lit = reduceMotion || index === activeIndex;
              const onLeft = index % 2 === 0;
              return (
                <div
                  key={fact.value}
                  className={`absolute w-[min(22vw,24rem)] -translate-y-1/2 transition-opacity duration-500 ${
                    onLeft
                      ? "right-[calc(100%+4rem)] text-right"
                      : "left-[calc(100%+4rem)]"
                  } ${lit ? "opacity-100" : "opacity-35"}`}
                  style={{ top: `${factTop(index)}%` }}
                >
                  {/* Thin line linking the fact to the towers */}
                  <span
                    className={`absolute top-1/2 h-px w-12 transition-colors duration-500 ${
                      onLeft ? "-right-16" : "-left-16"
                    } ${lit ? "bg-rose-deep" : "bg-night/20"}`}
                    aria-hidden="true"
                  />
                  <p className="font-display text-2xl leading-tight text-night xl:text-3xl 2xl:text-4xl">
                    {fact.value}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/80 xl:text-base">
                    {fact.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* ---------- Phones and tablets: the tower on top, the reached fact below ---------- */}
          <div className="flex w-full flex-col gap-5 lg:hidden">
            {/* Tall as the screen allows: the header (72px) and the fact below (about 13rem) take the rest */}
            <div className="relative -mx-4 h-[calc(100svh-18rem)] max-h-[36rem] min-h-[18rem] sm:-mx-6">
              <Towers />
              {band}
            </div>

            {reduceMotion ? (
              <ul className="flex flex-col gap-5">
                {facts.map((fact) => (
                  <li key={fact.value}>
                    <p className="font-display text-2xl text-night">
                      {fact.value}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink/80">
                      {fact.text}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="min-h-44 text-center">
                <p className="text-sm font-medium tracking-wide text-rose-deep">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(facts.length).padStart(2, "0")}
                </p>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="mt-3 font-display text-3xl leading-tight text-night sm:text-4xl">
                      {facts[activeIndex].value}
                    </p>
                    <p className="mx-auto mt-3 max-w-sm leading-relaxed text-ink/80">
                      {facts[activeIndex].text}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
