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

/*
  The opening scene, laid out and timed like the first section of findrealestate.com.

  How it works:
  - The <section> is 5 screens tall (3.5 on phones). Inside it, a "sticky" box stays pinned
    to the screen while you scroll through that height.
  - `scrollYProgress` goes from 0 (scene starts) to 1 (scene ends). Each layer turns that
    progress into its own movement with `useTransform`.
  - The section has a -100vh bottom margin, so the next section slides up over the last screen.

  What happens while you scroll:
    headline fades out -> the tower rises and comes closer, side clouds drift apart ->
    clouds rise from below -> a second line fades in, in the sky above the tower.

  Layers from back to front:
    sky -> headline -> tower -> side clouds -> smoke -> second line

  Cloud images supplied by the client: hero-cloud.webp (left and right) and hero-smoke-bed.webp (bottom).

  Tower: generic ChatGPT dummy tower cut-out (public/images/hero-tower-dummy.webp,
  transparent sky). Its bottom fades out (mask) and the rising smoke hides its base.
*/

// All scroll movements use the same curve: fast at first, then slowing down
const easeOut = (p: number) => 1 - Math.pow(1 - p, 1.7);

// Where the tower box sits. Its height sets its size (the width follows the image's shape).
// The tower itself is at 58% across the render, so the box is shifted left by 58% of its own
// width to centre the tower on screen. It starts with the tower's top a little above 60% of
// the screen height; "--rise" is how far it rises while you scroll.
const towerPlacement =
  "absolute top-[56vh] left-1/2 aspect-[571/1969] h-[75vh] -translate-x-1/2 [--rise:22vh] lg:top-[60vh] lg:h-[85vh] lg:[--rise:26vh]";

// Fades the render's left, right and bottom edges (trees and road) into the sky
const towerMask =
  "[mask-image:linear-gradient(to_bottom,black_45%,transparent_75%)]";

function Tower() {
  return (
    <Image
      src="/images/hero-tower-dummy.webp"
      alt=""
      fill
      preload
      sizes="(min-width: 1024px) 36vh, 32vh"
      className="object-contain object-top"
    />
  );
}

// On page load everything starts white; the sky fades in, then the headline letters rise one by
// one from behind an invisible line, then the EOI badge, while the towers rise
// into place. These are the start times (in seconds) of each step.
const LOAD = { sky: 0, letters: 0.5, line: 1.1, towers: 0.2 };
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const HEADLINE = "Elevate Your Perspective";

function AnimatedHeadline({ animate }: { animate: boolean }) {
  let letterIndex = 0;
  return (
    <h1
      aria-label={`${HEADLINE} Above Neopolis.`}
      className="font-display text-[7.6vw] leading-none tracking-[-0.02em] text-white md:text-[6vw]"
    >
      {HEADLINE.split(" ").map((word, wordIndex) => (
        // Each word stays on one line; the space after it lets the line wrap between words.
        // "overflow-hidden" is the line the letters rise from behind. The padding (cancelled out by
        // the negative margin) gives the clip room, so the top of the "f" and the tails of "y" and
        // "q" are never cut off.
        <span key={wordIndex} aria-hidden="true">
          <span className="-mx-[0.1em] -my-[0.25em] inline-block overflow-hidden px-[0.1em] py-[0.25em] whitespace-nowrap">
            {/* An "f" is kept together with the letter after it: the font joins them ("fe"
                has a special joined shape) and splitting them would break that join */}
            {(word.match(/f.|./g) ?? []).map((letter) => {
              // Same delay for every letter: the whole line rises at once (was letter by letter, changed on request)
              const delay = LOAD.letters;
              letterIndex++;
              return (
                <motion.span
                  key={letterIndex}
                  className="inline-block"
                  initial={animate ? { y: "135%" } : false}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.6, delay, ease: [0.25, 1, 0.5, 1] }}
                >
                  {letter}
                </motion.span>
              );
            })}
          </span>{" "}
        </span>
      ))}
    </h1>
  );
}

// Fades an element up into place on page load, starting at `delay` seconds
function fadeUpOnLoad(animate: boolean, delay: number) {
  return {
    initial: animate ? { opacity: 0, y: 16 } : false,
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE_OUT_EXPO },
  } as const;
}

export default function HeroSkyScene() {
  const sceneRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  // With "reduce motion" turned on we show the first frame only and skip the scroll scene
  const animate = !reduceMotion;

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  // Headline: fades out early, shrinks a little and drifts down
  const textOpacity = useTransform(scrollYProgress, (p) =>
    transform(p, [0, 0.04, 0.13, 0.25], [1, 0.67, 0.23, 0]),
  );
  const textScale = useTransform(scrollYProgress, (p) => 1 - 0.1 * p);
  const textY = useTransform(scrollYProgress, (p) => `${19 * p}vh`);
  // Once the headline has faded, its button should not catch clicks any more
  const textPointerEvents = useTransform(scrollYProgress, (p) =>
    p > 0.2 ? "none" : "auto",
  );

  // Tower: rises and comes closer (kept modest so the sky above it stays clear for the second line)
  const towerMove = {
    y: useTransform(
      scrollYProgress,
      (p) => `calc(var(--rise) * ${-easeOut(p)})`,
    ),
    scale: useTransform(scrollYProgress, (p) => 1 + 0.15 * easeOut(p)),
  };

  // Second line: fades in on the clouds once the tower has risen
  const outroOpacity = useTransform(scrollYProgress, (p) =>
    transform(p, [0.36, 0.5], [0, 1]),
  );
  const outroY = useTransform(scrollYProgress, (p) =>
    transform(p, [0.36, 0.5], [30, 0]),
  );

  // Side clouds drift apart; the smoke rises from below the screen.
  // "--drift" (set on each cloud) is how far it moves: further on phones, where the screen is narrow.
  const leftCloudX = useTransform(
    scrollYProgress,
    (p) => `calc(var(--drift) * ${easeOut(p)})`,
  );
  const rightCloudX = leftCloudX;
  // "--smoke-from" (set on the smoke) is where it starts: 70% down on desktop, higher on
  // phones so it already covers the base of the towers
  const smokeY = useTransform(
    scrollYProgress,
    (p) => `calc(var(--smoke-from) * ${1 - easeOut(p)} + ${2 * easeOut(p)}%)`,
  );

  return (
    <section
      ref={sceneRef}
      data-hero-scene
      aria-label="Two 57-floor towers in Neopolis"
      className={
        animate ? "relative -mb-[100vh] h-[350vh] md:h-[500vh]" : "relative"
      }
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Sky: blue at the top, soft peach low on the left */}
        <Image
          src="/images/hero-sky.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />

        {/*
          Headline, line and button, centred a little above the middle of the screen.
          It sits behind the tower, so the tower rises in front of it as you scroll.
        */}
        <motion.div
          className="absolute inset-0 z-[3] grid place-content-center px-4 pb-[52vw] text-center lg:pb-[11.9vw]"
          style={
            animate
              ? {
                  opacity: textOpacity,
                  scale: textScale,
                  y: textY,
                  pointerEvents: textPointerEvents,
                }
              : undefined
          }
        >
          <AnimatedHeadline animate={animate} />
          {/*
            EOI badge, rebuilt from the client's EOI creative. Every size is in "em", so the
            whole badge scales from the one font size on the outer box (vw-based).
          */}
          <motion.div
            {...fadeUpOnLoad(animate, LOAD.line)}
            className="mx-auto mt-[1.6em] text-[1.55vw] md:mt-[1.8em] md:text-[0.78vw]"
          >
            <div className="inline-flex items-stretch gap-[1.6em] max-md:gap-[1.2em] max-md:pr-[1.8em] max-md:pl-[2em] rounded-tl-[2.4em] rounded-tr-[0.4em] rounded-br-[2.4em] rounded-bl-[0.4em] bg-[linear-gradient(100deg,#052a5e_0%,#06397f_55%,#174b9f_100%)] py-[1.3em] pr-[2.6em] pl-[2.8em] text-left shadow-[0_1em_3em_rgba(5,42,94,0.35)]">
              <div className="flex flex-col">
                <p className="flex items-center gap-[0.35em] font-badge text-[#e9d38f]">
                  <span className="text-[8.6em] leading-[0.8]">EOI</span>
                  <span className="text-[4.1em] leading-[0.86]">
                    NOW
                    <br />
                    OPEN
                  </span>
                </p>
                <p className="mt-[0.5em] text-[max(1.45em,10px)] leading-none font-medium text-white">
                  Limited Period Offer
                </p>
              </div>
              <div className="w-px bg-white/45" aria-hidden="true" />
              <div className="flex flex-col justify-center whitespace-nowrap text-white">
                <p className="text-[max(1.3em,10px)] leading-none font-semibold tracking-[0.02em]">
                  EARLYBIRD ADVANTAGE
                </p>
                <p className="mt-[0.55em] text-[max(1.2em,10px)] leading-none">
                  Base Price Starts From
                </p>
                <p className="mt-[0.35em] flex items-baseline gap-[0.25em] font-badge leading-none">
                  <span className="text-[1.5em]">₹</span>
                  <span className="text-[3.7em]">9,999/sft.</span>
                  <span className="self-start text-[1.3em]">*</span>
                </p>
              </div>
            </div>
            <p className="mt-[0.9em] text-[max(1.15em,10px)] text-white/75">*T&amp;C apply</p>
          </motion.div>
        </motion.div>

        {/*
          Tower. The outer box makes it rise into place on page load; the inner one moves on scroll.
        */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-[1]"
          initial={animate ? { y: "30vh" } : false}
          animate={{ y: 0 }}
          transition={{
            duration: 1.8,
            delay: LOAD.towers,
            ease: EASE_OUT_EXPO,
          }}
        >
          <div className={towerPlacement}>
            <motion.div
              className={`absolute inset-0 origin-bottom ${towerMask}`}
              style={animate ? towerMove : undefined}
            >
              <Tower />
            </motion.div>
          </div>
        </motion.div>

        {/* Side clouds: the same cloud twice, sticking out past the left and right edges */}
        <motion.div
          className="pointer-events-none absolute top-[55vh] -left-[34vw] z-[2] h-[32vw] w-[75vw] [--drift:-50vw] lg:top-[25%] lg:-left-[17.5vw] lg:h-[24.8vw] lg:w-[58.5vw] lg:[--drift:-8.5vw]"
          style={animate ? { x: leftCloudX } : undefined}
        >
          <Image
            src="/images/hero-cloud.webp"
            alt=""
            fill
            sizes="60vw"
            className="object-cover"
          />
        </motion.div>
        <motion.div
          className="pointer-events-none absolute top-[51vh] -right-[32vw] z-[2] h-[28vw] w-[66vw] [--drift:45vw] lg:top-[20%] lg:-right-[17.5vw] lg:h-[20.7vw] lg:w-[48.8vw] lg:[--drift:7vw]"
          style={animate ? { x: rightCloudX } : undefined}
        >
          <Image
            src="/images/hero-cloud.webp"
            alt=""
            fill
            sizes="50vw"
            className="object-cover"
          />
        </motion.div>

        {/*
          Smoke: a band of cloud that rises from below the screen. The cloud image is slightly
          see-through, so a white fill behind its lower half keeps the base of the towers hidden.
        */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[120vw] bg-[linear-gradient(to_bottom,transparent_35%,var(--color-blush)_60%)] [--smoke-from:52%] md:h-[85vw] lg:h-[32.3vw] lg:[--smoke-from:70%]"
          style={{ y: animate ? smokeY : "var(--smoke-from)" }}
        >
          <Image
            src="/images/hero-smoke-bed.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-top"
          />
        </motion.div>

        {/* Second line, in the sky above the towers once they have risen (hidden when motion is reduced) */}
        {animate && (
          <motion.div
            className="pointer-events-none absolute inset-x-0 top-[14vh] z-[4] px-4 text-center md:top-[13vh]"
            style={{ opacity: outroOpacity, y: outroY }}
            aria-hidden="true"
          >
            <p className="font-display text-[7.6vw] leading-none tracking-[-0.02em] text-white md:text-[6vw]">
              Above Neopolis.
            </p>
          </motion.div>
        )}

        {/* Page load: the scene starts white and the sky fades in */}
        {animate && (
          <motion.div
            className="pointer-events-none absolute inset-0 z-[5] bg-blush"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.2, delay: LOAD.sky, ease: "easeOut" }}
            aria-hidden="true"
          />
        )}
      </div>

      {/*
        Hand-over to the next section: a still band of smoke, ending in solid white, sitting right
        above the next section. It scrolls up over the pinned scene with it, so the clouds swallow
        the scene and carry straight on into the cloud bank with the key numbers (in Hero.tsx).
      */}
      {animate && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 bottom-[100vh] z-10"
          aria-hidden="true"
        >
          <div className="absolute inset-x-0 bottom-0 h-[120vw] bg-[linear-gradient(to_bottom,transparent_35%,var(--color-blush)_60%)] md:h-[85vw] lg:h-[32.3vw]">
            <Image
              src="/images/hero-smoke-bed.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      )}
    </section>
  );
}
