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
import { ArrowRight } from "@phosphor-icons/react";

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

  Tower: the CODE 19 elevation cut out of the Globus brochure (public/images/code19-tower.png,
  transparent sky). The render also shows trees and a road at its foot, so its left, right and
  bottom edges fade out (mask) and the rising smoke hides its base.
*/

// All scroll movements use the same curve: fast at first, then slowing down
const easeOut = (p: number) => 1 - Math.pow(1 - p, 1.7);

// Where the tower box sits. Its height sets its size (the width follows the image's shape).
// The tower itself is at 58% across the render, so the box is shifted left by 58% of its own
// width to centre the tower on screen. It starts with the tower's top a little above 60% of
// the screen height; "--rise" is how far it rises while you scroll.
const towerPlacement =
  "absolute top-[58vh] left-1/2 aspect-[1043/680] h-[78vh] -translate-x-[58%] [--rise:24vh] lg:h-[88vh] lg:[--rise:28vh]";

// Fades the render's left, right and bottom edges (trees and road) into the sky
const towerMask =
  "[mask-image:linear-gradient(to_right,transparent_8%,black_32%,black_80%,transparent_96%),linear-gradient(to_bottom,black_55%,transparent_80%)] [mask-composite:intersect]";

function Tower() {
  return (
    <Image
      src="/images/code19-tower.png"
      alt=""
      fill
      preload
      sizes="(min-width: 1024px) 140vh, 125vh"
      className="object-contain object-bottom"
    />
  );
}

// On page load everything starts white; the sky fades in, then the headline letters rise one by
// one from behind an invisible line, then the line of text and the button, while the towers rise
// into place. These are the start times (in seconds) of each step.
const LOAD = { sky: 0, letters: 0.5, line: 1.1, button: 1.3, towers: 0.2 };
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const HEADLINE = "A Promise of Progress.";

function AnimatedHeadline({ animate }: { animate: boolean }) {
  let letterIndex = 0;
  return (
    <h1
      aria-label={HEADLINE}
      className="font-display text-[9.6vw] leading-none tracking-[-0.02em] text-night md:text-[7.3vw]"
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
              const delay = LOAD.letters + letterIndex++ * 0.03;
              return (
                <motion.span
                  key={letterIndex}
                  className="inline-block"
                  initial={animate ? { y: "135%" } : false}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, delay, ease: EASE_OUT_EXPO }}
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
      aria-label="19 by Globus Developers, two 57-floor towers in Neopolis"
      className={
        animate ? "relative -mb-[100vh] h-[350vh] md:h-[500vh]" : "relative"
      }
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Sky: blue at the top, soft peach low on the left */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_12%_95%,#f6cfb0_0%,transparent_70%),linear-gradient(to_bottom,#9dbfe2_0%,#c3d8ee_45%,#e9eef4_100%)]" />

        {/*
          Headline, line and button, centred a little above the middle of the screen.
          It sits behind the tower, so the tower rises in front of it as you scroll.
        */}
        <motion.div
          className="absolute inset-0 grid place-content-center px-4 pb-[52vw] text-center lg:pb-[11.9vw]"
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
          <motion.p
            {...fadeUpOnLoad(animate, LOAD.line)}
            className="mx-auto mt-[0.4em] max-w-[34em] text-[4.27vw] leading-[1.3] font-medium md:text-[1.67vw]"
          >
            <span className="text-night">
              Ultra-luxury residences in two 57-floor towers in Neopolis,
            </span>{" "}
            <span className="text-night/50">
              acquired by Globus Developers.
            </span>
          </motion.p>
          <motion.div
            {...fadeUpOnLoad(animate, LOAD.button)}
            className="mt-8 md:mt-[2.1vw]"
          >
            <a
              href="#enquire"
              className="group inline-flex items-center gap-3 rounded-full bg-night px-6 py-3 font-medium text-sand transition hover:bg-night-deep active:scale-[0.98]"
            >
              Book a Site Visit
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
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
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[120vw] bg-[linear-gradient(to_bottom,transparent_35%,white_60%)] [--smoke-from:52%] md:h-[85vw] lg:h-[32.3vw] lg:[--smoke-from:70%]"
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
            <p className="font-display text-4xl leading-tight text-night sm:text-5xl lg:text-6xl">
              02 towers. <span className="block sm:inline">57 floors.</span>
            </p>
            <p className="mt-3 text-base text-night/80 md:text-lg">
              Rising over Neopolis.
            </p>
          </motion.div>
        )}

        {/* Page load: the scene starts white and the sky fades in */}
        {animate && (
          <motion.div
            className="pointer-events-none absolute inset-0 z-[5] bg-white"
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
          <div className="absolute inset-x-0 bottom-0 h-[120vw] bg-[linear-gradient(to_bottom,transparent_35%,white_60%)] md:h-[85vw] lg:h-[32.3vw]">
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
