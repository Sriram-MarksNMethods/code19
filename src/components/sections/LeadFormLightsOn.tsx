"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  transform,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import ContactForm from "@/components/ContactForm";
import { PHONE_DISPLAY, PHONE_LINK } from "@/data/contact";

/*
  Contact section, option A: "lights come on".
  The page goes from morning to night, and this is the last scene: the tower at night.
  As the photo scrolls into view it starts dark and brightens, as if the lights are being
  switched on, while stars fade in above. The form card (dark, like the night around it)
  sits over the bottom of the photo.
*/
export default function LeadFormLightsOn() {
  const photoRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // 0 when the photo's top enters the screen, 1 when its middle reaches the middle
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "center center"],
  });

  // Function form, so the values stay clamped (see the note in PROGRESS.md)
  const filter = useTransform(scrollYProgress, (p) => {
    const brightness = transform(p, [0.2, 1], [0.3, 1]);
    const saturate = transform(p, [0.2, 1], [0.4, 1]);
    return `brightness(${brightness}) saturate(${saturate})`;
  });
  const starsOpacity = useTransform(scrollYProgress, (p) =>
    transform(p, [0.4, 1], [0, 1]),
  );

  return (
    <section id="enquire" className="relative bg-night pt-16 pb-14 md:pt-32 md:pb-28">
      {/* Stars over the whole section */}
      <motion.div
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(1px_1px_at_20px_30px,white,transparent),radial-gradient(1px_1px_at_120px_80px,white,transparent),radial-gradient(1.5px_1.5px_at_70px_150px,white,transparent),radial-gradient(1px_1px_at_160px_190px,white,transparent)] [background-size:200px_220px]"
        style={reduceMotion ? { opacity: 0.6 } : { opacity: starsOpacity }}
        aria-hidden="true"
      />

      {/* Invitation, centred above the tower */}
      <div className="relative mx-auto max-w-2xl px-4 text-center text-sand sm:px-6">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-rose">
          Enquire
        </p>
        <h2 className="font-display text-3xl leading-tight md:text-5xl">
          See 19 in person
        </h2>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-sand/80">
          Share your details and our team will call you to plan a site visit,
          share prices and walk you through the floor plans.
        </p>
      </div>

      {/* The tower at night, brightening as it scrolls in */}
      <div
        ref={photoRef}
        className="relative mt-10 aspect-square w-full sm:aspect-[4/3] md:mt-14 md:aspect-[2/1]"
      >
        <motion.div
          className="absolute inset-0"
          style={reduceMotion ? undefined : { filter }}
        >
          {/* PLACEHOLDER: free Unsplash stock photo of residential buildings lit at night */}
          <Image
            src="/images/stock/tower-night.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
        {/* Soft edges into the night background, top and bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-night via-transparent to-night" />
      </div>

      {/* Form card, overlapping the bottom of the photo. The floating brochure button hides
          while "#enquire-form" is on screen (BrochureButton.tsx) */}
      <div className="relative mx-auto -mt-16 max-w-xl px-4 sm:px-6 md:-mt-48">
        <div
          id="enquire-form"
          className="border border-sand/15 bg-night-deep/80 p-4 shadow-[0_24px_60px_rgb(0_0_0/0.45)] backdrop-blur-sm md:p-10"
        >
          <ContactForm variant="section" />
        </div>
        <p className="mt-8 text-center text-sand/80">
          Prefer to talk now?{" "}
          <a
            href={PHONE_LINK}
            className="font-medium text-rose underline underline-offset-4 hover:text-sand"
          >
            {PHONE_DISPLAY}
          </a>
        </p>
      </div>
    </section>
  );
}
