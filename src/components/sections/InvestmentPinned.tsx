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
import { benefits, investmentIntro } from "@/data/investment";

/*
  Investment: the points, one per screen.

  How it works:
  - The section is 4 screens tall. Inside it, a full-screen box is "sticky": it stays on
    screen while you scroll through that height.
  - As you scroll, the four points take turns in the middle of the screen in large type
    (sliding up and fading into each other), with a 01 / 04 counter and progress bars.
  - Each point has its own background photo; they cross-fade, and the photos slowly zoom
    out while you scroll.

  With "reduce motion" turned on, the four points are simply listed over one photo.
*/

const EASE = [0.16, 1, 0.3, 1] as const;

export default function InvestmentPinned() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setIndex(Math.min(benefits.length - 1, Math.floor(p * benefits.length)));
  });
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);

  if (reduceMotion) {
    return (
      <section className="relative bg-night py-16 text-sand md:py-24">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl leading-tight md:text-5xl">
            {investmentIntro.title}
          </h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <li key={benefit.title}>
                <h3 className="font-display text-2xl leading-tight md:text-4xl">{benefit.title}</h3>
                <p className="mt-2 text-sand/80">{benefit.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  const benefit = benefits[index];

  return (
    <section ref={ref} className="relative h-[400vh] bg-night text-sand">
      {/* "svh" = the screen height with the phone's browser bars showing, so the pinned
          screen doesn't jump or get cut off when the address bar slides in and out */}
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Background photos: one per point, cross-fading, slowly zooming out */}
        <motion.div className="absolute inset-0" style={{ scale: photoScale }}>
          {benefits.map((item, i) => (
            <motion.div
              key={item.image}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: i === index ? 1 : 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          ))}
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-night/85 via-night/60 to-night/90" />

        {/* Phones: just below the 72px header at the top, and room at the bottom for the
            48px Call / WhatsApp bar */}
        <div className="relative mx-auto flex h-full max-w-page flex-col px-4 pt-[4.75rem] pb-16 sm:px-6 md:pt-28 md:pb-12 lg:px-8">
          {/* Section heading at the top. Desktop: a wider box with balanced lines, so the
              heading sits on two even lines */}
          <div>
            <h2 className="font-display text-2xl leading-tight text-balance md:text-5xl lg:max-w-5xl">
              {investmentIntro.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-sand/75 md:text-base">
              {investmentIntro.text}
            </p>
          </div>

          {/* The current point, large, in the middle */}
          <div className="flex flex-1 items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={benefit.title}
                className="max-w-4xl"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <benefit.icon
                  weight="light"
                  className="size-8 text-rose md:size-11"
                />
                <h3 className="mt-3 font-display text-2xl leading-tight md:mt-6 md:text-4xl">
                  {benefit.title}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-sand/85 md:mt-6 md:text-xl">
                  {benefit.text}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Counter and progress bars */}
          <div className="flex items-center gap-6">
            <p className="font-display text-xl tabular-nums">
              {String(index + 1).padStart(2, "0")}{" "}
              <span className="text-sand/50">
                / {String(benefits.length).padStart(2, "0")}
              </span>
            </p>
            <div className="flex flex-1 gap-2" aria-hidden="true">
              {benefits.map((item, i) => (
                <span
                  key={item.title}
                  className={`h-0.5 flex-1 transition-colors duration-500 ${
                    i <= index ? "bg-rose" : "bg-sand/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
