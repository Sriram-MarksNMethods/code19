"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  transform,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { zones } from "@/data/amenities";

/*
  Amenities, from day to night.

  How it works:
  - The zones go up the building in order: the clubhouse and two placeholder zones (lorem ipsum).
  - While you scroll through the section, its background colour moves from golden hour
    to sunset and finally night, when stars fade in.
  - Each zone is a card that is "sticky": it stops near the top of the screen and the next
    card slides up over it, a little lower, so the cards stack like a deck.
    (Tablets and desktop only.)
  - Phones: the three cards are a carousel instead. It moves to the next card every
    2 seconds while on screen, can be swiped, and has dots underneath. To loop without
    sliding back past every card, a copy of the first card sits after the last one: the
    carousel slides onto the copy, then jumps (without animation) to the real first card.

  With "reduce motion" turned on the background stays the same, nothing stacks and the
  carousel only moves when swiped or when a dot is tapped.
*/

// The small line above each zone's name (where it is), in the same order as the zones
const times = [
  { label: "G+7 Clubhouse" },
  { label: "Lorem ipsum dolor" },
  { label: "Lorem ipsum sit amet" },
];

// Background colour at each stage of the scroll: golden hour, sunset, night
const skyColours = ["#f3dcc2", "#c99b95", "#0e1b33"];

// Phone carousel: how long each card shows, and how far a swipe must go to change card
const SLIDE_MS = 2000;
const SWIPE_PX = 40;

export default function AmenitiesDayNight() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Phone carousel. `slide` can be zones.length: that is the copy of the first card.
  // Watch the clipping box, not the sliding row: the row itself moves off screen to the left
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackInView = useInView(carouselRef);
  const [slide, setSlide] = useState(0);
  const [animated, setAnimated] = useState(true);
  const [touching, setTouching] = useState(false);
  const touchStartX = useRef(0);

  // Next card every 2 seconds, while the carousel is on screen and not being touched.
  // (The timer restarts after every change, so a swipe gets a full 2 seconds too.)
  useEffect(() => {
    if (reduceMotion || !trackInView || touching) return;
    const isPhone = window.matchMedia("(max-width: 767px)").matches;
    if (!isPhone) return;
    const timer = setTimeout(() => setSlide((s) => s + 1), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [slide, reduceMotion, trackInView, touching]);

  // After the instant jump back to the first card, turn the slide animation back on
  useEffect(() => {
    if (animated) return;
    const frame = requestAnimationFrame(() =>
      requestAnimationFrame(() => setAnimated(true)),
    );
    return () => cancelAnimationFrame(frame);
  }, [animated]);

  function handleSlideEnd(event: React.TransitionEvent) {
    // Only the track's own slide (not transitions inside the cards)
    if (event.target !== event.currentTarget) return;
    if (slide === zones.length) {
      setAnimated(false);
      setSlide(0);
    }
  }

  function handleTouchEnd(event: React.TouchEvent) {
    setTouching(false);
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    if (distance < -SWIPE_PX) setSlide(Math.min(slide + 1, zones.length));
    if (distance > SWIPE_PX) setSlide(Math.max(slide - 1, 0));
  }

  // The copy of the first card is added at the end (shown on phones only)
  const cards = [...zones, zones[0]];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end end"],
  });

  const backgroundColor = useTransform(
    scrollYProgress,
    [0.05, 0.45, 0.85],
    skyColours,
  );
  const starsOpacity = useTransform(scrollYProgress, (p) =>
    transform(p, [0.7, 0.95], [0, 1]),
  );

  return (
    <motion.section
      id="amenities"
      ref={sectionRef}
      className="relative bg-pearl py-16 md:py-32"
      style={reduceMotion ? undefined : { backgroundColor }}
    >
      {/* Stars: tiny dots, repeated, fading in at night */}
      {!reduceMotion && (
        <motion.div
          className="pointer-events-none absolute inset-0 [background-image:radial-gradient(1px_1px_at_20px_30px,white,transparent),radial-gradient(1px_1px_at_120px_80px,white,transparent),radial-gradient(1.5px_1.5px_at_70px_150px,white,transparent),radial-gradient(1px_1px_at_160px_190px,white,transparent)] [background-size:200px_220px]"
          style={{ opacity: starsOpacity }}
          aria-hidden="true"
        />
      )}

      <div className="relative mx-auto max-w-page px-4 sm:px-6 lg:px-8">
        {/* One line on phones: the font shrinks with the screen width (never above 30px) */}
        <h2 className="font-display text-3xl leading-tight text-night md:text-5xl max-sm:text-[min(1.875rem,calc((100vw-2rem)/18.4))] max-md:whitespace-nowrap">
          FIND YOUR KIND OF EXTRAORDINARY
        </h2>

        {/* On phones this box clips the carousel; on larger screens it must not clip, or the
            sticky cards stop sticking */}
        <div ref={carouselRef} className="mt-8 max-md:overflow-hidden md:mt-12">
          <div
            // Phones: a row of cards, moved left by one card width per slide
            className={`max-md:flex max-md:translate-x-[calc(var(--slide)*-100%)] max-md:touch-pan-y max-md:ease-[cubic-bezier(0.65,0,0.35,1)] ${
              animated ? "max-md:transition-transform max-md:duration-700" : ""
            }`}
            style={{ "--slide": slide } as React.CSSProperties}
            onTransitionEnd={handleSlideEnd}
            onTouchStart={(event) => {
              setTouching(true);
              touchStartX.current = event.touches[0].clientX;
            }}
            onTouchEnd={handleTouchEnd}
          >
            {cards.map((zone, index) => {
              const time = times[index % zones.length];
              const isCopy = index === zones.length;
              return (
                <article
                  key={isCopy ? "copy" : zone.name}
                  aria-hidden={isCopy || undefined}
                  inert={isCopy}
                  className={`grid overflow-hidden bg-sand shadow-[0_-12px_40px_rgb(0_34_46/0.18)] max-md:w-full max-md:shrink-0 max-md:content-start md:grid-cols-2 ${
                    isCopy ? "md:hidden" : ""
                  } ${
                    reduceMotion
                      ? "md:mb-6"
                      : `md:sticky ${index === zones.length - 1 ? "md:mb-0" : "md:mb-[30vh]"}`
                  }`}
                  // Each card stops a little lower than the one before, so the stack shows
                  style={
                    reduceMotion
                      ? undefined
                      : { top: `calc(6rem + ${index * 1.75}rem)` }
                  }
                >
                  {/* Photos: main photo, plus up to two small ones */}
                  <div className="grid grid-cols-2 gap-1">
                    <div
                      className={`relative ${
                        zone.images.length > 1
                          ? "col-span-2 aspect-[16/10]"
                          : "col-span-2 aspect-[4/3] md:aspect-auto"
                      }`}
                    >
                      <Image
                        src={zone.images[0].src}
                        alt={zone.images[0].alt}
                        fill
                        sizes="(min-width: 768px) 45vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    {zone.images.slice(1).map((image) => (
                      <div key={image.src} className="relative aspect-[4/3]">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 768px) 22vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Details */}
                  <div className="p-6 md:p-10">
                    <p className="flex items-center gap-2 text-sm text-rose-deep">
                      {time.label}
                    </p>
                    <h3 className="mt-3 font-display text-2xl leading-tight text-night md:text-4xl">
                      {zone.name}
                    </h3>
                    {zone.text && (
                      <p className="mt-4 leading-relaxed text-ink/80">
                        {zone.text}
                      </p>
                    )}
                    <ul className="mt-6 grid gap-x-6 gap-y-2.5 text-sm text-ink sm:grid-cols-2">
                      {zone.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="border-l-2 border-rose pl-3"
                        >
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Carousel dots (phones only) */}
        <div className="mt-5 flex justify-center gap-2 md:hidden">
          {zones.map((zone, index) => (
            <button
              key={zone.name}
              type="button"
              onClick={() => setSlide(index)}
              aria-label={`Show ${zone.name}`}
              aria-current={slide % zones.length === index}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                slide % zones.length === index
                  ? "w-6 bg-night"
                  : "w-1.5 bg-night/30"
              }`}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
