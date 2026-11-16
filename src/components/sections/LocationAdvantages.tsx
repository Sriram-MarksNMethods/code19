"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  Briefcase,
  FilmSlate,
  FirstAid,
  ForkKnife,
  GraduationCap,
  MapPin,
  Path,
} from "@phosphor-icons/react";
import Reveal from "@/components/Reveal";
import { MAPS_LINK } from "@/data/contact";

/*
  Location: drive-time rings.

  How it works:
  - 19 sits in the middle of rings at 5, 10 and 20 minutes. Every place is a dot, placed
    as far from the middle as its drive time (30 seconds = right next to 19, 20 minutes =
    the outer ring).
  - Each of the six categories has its own slice of the circle (60 degrees each). Positions
    around the circle are only for layout, not compass directions.
  - Picking a category lights up its slice: lines draw out from 19 to its places, and their
    names and times show. The other places stay as faint dots.
  - The chosen category's places are also listed as text next to the rings. On phones the
    names on the rings are hidden (they would be too small to read) and the list does that job.
  - The Google map sits underneath.
  - The categories move on by themselves every few seconds (a thin bar fills in the active
    button to show it). This only runs while the section is on screen, pauses while the
    mouse is over the rings or the list, and stops for good once the visitor picks a
    category. Not with "reduce motion" turned on.
*/

const AUTO_SECONDS = 2;

// Drive times: PLACEHOLDER, carried over from the Linq page (also in Neopolis); confirm for 19
const categories = [
  {
    icon: Path,
    title: "Getting around",
    places: [
      ["ORR", "2 mins"],
      ["Gandipet Lake", "5 mins"],
      ["Financial District", "8 mins"],
      ["RGIA Airport", "20 mins"],
    ],
  },
  {
    icon: Briefcase,
    title: "IT & business",
    places: [
      ["Wipro Campus", "10 mins"],
      ["Microsoft India", "10 mins"],
      ["Amazon", "10 mins"],
      ["Infosys Campus", "10 mins"],
    ],
  },
  {
    icon: GraduationCap,
    title: "Education",
    places: [
      ["MGIT", "30 secs"],
      ["CBIT", "1 min"],
      ["Rockwell International School", "3 mins"],
      ["Oakridge International School", "12 mins"],
    ],
  },
  {
    icon: FirstAid,
    title: "Healthcare",
    places: [
      ["Medicover Hospitals", "8 mins"],
      ["Continental Hospitals", "10 mins"],
      ["CARE Hospitals", "10 mins"],
    ],
  },
  {
    icon: ForkKnife,
    title: "Hospitality",
    places: [
      ["The Golkonda Resorts & Spa", "2 mins"],
      ["Sheraton", "8 mins"],
      ["Hyatt Gachibowli", "10 mins"],
    ],
  },
  {
    icon: FilmSlate,
    title: "Shopping & leisure",
    places: [
      ["Ocean Park", "2 mins"],
      ["Allu Cinemas", "5 mins"],
      ["Kokapet One Mall", "5 mins"],
    ],
  },
];

// Google Maps embed of the Globus Developers office in Puppalguda (no API key needed)
const MAP_URL =
  "https://www.google.com/maps?q=Globus+Developers+Puppalguda+Hyderabad&output=embed";

// ---------- Ring geometry (SVG units: the drawing is 200 x 200, centred on 0,0) ----------
const CENTRE_RADIUS = 15; // the 19 circle in the middle
const OUTER_RADIUS = 88; // the 20-minute ring
const MAX_MINUTES = 20;

// "2 mins" -> 2, "30 secs" -> 0.5
function toMinutes(time: string) {
  const value = parseFloat(time);
  return time.includes("sec") ? value / 60 : value;
}

// Distance from the middle for a drive time
function radiusFor(minutes: number) {
  return (
    CENTRE_RADIUS +
    (Math.min(minutes, MAX_MINUTES) / MAX_MINUTES) *
      (OUTER_RADIUS - CENTRE_RADIUS)
  );
}

// Every place with its position: category k gets the slice centred on k * 60 degrees
// (starting at the top), and its places are spread across that slice
const dots = categories.flatMap((category, k) =>
  category.places.map(([name, time], i) => {
    const count = category.places.length;
    const spread = 40; // degrees used inside the 60-degree slice
    const angle =
      -90 + k * 60 + (count > 1 ? -spread / 2 + (i * spread) / (count - 1) : 0);
    const radians = (angle * Math.PI) / 180;
    const r = radiusFor(toMinutes(time));
    return {
      name,
      time,
      category: k,
      x: r * Math.cos(radians),
      y: r * Math.sin(radians),
    };
  }),
);

const rings = [5, 10, 20];

export default function LocationAdvantages() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  // Automatic cycling through the categories
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.4 });
  const [pickedByVisitor, setPickedByVisitor] = useState(false);
  const [pausedByMouse, setPausedByMouse] = useState(false);
  const autoPlaying =
    !reduceMotion && !pickedByVisitor && !pausedByMouse && inView;

  useEffect(() => {
    if (!autoPlaying) return;
    const timer = setTimeout(
      () => setActive((current) => (current + 1) % categories.length),
      AUTO_SECONDS * 1000,
    );
    return () => clearTimeout(timer);
  }, [autoPlaying, active]);
  const category = categories[active];

  return (
    <section ref={sectionRef} id="location" className="py-16 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: heading, category buttons and the chosen category's places */}
          <div className="lg:col-span-5">
            <Reveal>
              {/* One line on phones: the font shrinks with the screen width (never above 30px) */}
              <h2 className="font-display text-3xl leading-tight text-night md:text-5xl max-sm:text-[min(1.875rem,calc((100vw-2rem)/18.4))] max-md:whitespace-nowrap">
                WELL CONNECTED TO WHAT'S NEXT
              </h2>
              <p className="mt-5 max-w-[60ch] leading-relaxed text-ink/80">
                With Neopolis around the corner and the Financial District just minutes away, 19 puts key business hubs, schools, healthcare and leisure destinations within easy reach. It's a location that keeps your day moving without keeping you far from home.
              </p>
            </Reveal>

            {/* Phones: two equal buttons per row, centred, each label on one line */}
            <div
              className="mt-8 flex flex-wrap gap-2 max-md:justify-center md:mt-10"
              role="tablist"
              aria-label="Places by category"
            >
              {categories.map((item, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={item.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActive(index);
                      setPickedByVisitor(true);
                    }}
                    className={`relative flex items-center gap-1.5 overflow-hidden border px-2 py-2.5 text-sm whitespace-nowrap transition-colors max-md:basis-[calc(50%-0.25rem)] max-md:justify-center md:gap-2 md:px-4 ${
                      isActive
                        ? "border-night bg-night text-sand"
                        : "border-night/20 text-night/80 hover:border-night/50 hover:text-night"
                    }`}
                  >
                    <item.icon size={18} weight="light" />
                    {item.title}
                    {/* Timer bar: fills while the category is showing on its own */}
                    {isActive && autoPlaying && (
                      <motion.span
                        key={active}
                        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-rose"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: AUTO_SECONDS, ease: "linear" }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <ul
              className="mt-8 divide-y divide-night/10 border-y border-night/10"
              role="tabpanel"
              onMouseEnter={() => setPausedByMouse(true)}
              onMouseLeave={() => setPausedByMouse(false)}
            >
              {category.places.map(([place, time]) => (
                <li
                  key={place}
                  onMouseEnter={() => setHovered(place)}
                  onMouseLeave={() => setHovered(null)}
                  className={`flex justify-between gap-4 py-3 transition-colors ${
                    hovered === place ? "text-rose-deep" : ""
                  }`}
                >
                  <span className="text-ink/85">{place}</span>
                  <span className="shrink-0 font-medium text-night">
                    {time}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs text-ink/60">
              Travel times are indicative and may vary with traffic and route.
            </p>
          </div>

          {/* Right: the drive-time rings */}
          <div className="lg:col-span-7">
            <svg
              viewBox="-100 -100 200 200"
              className="mx-auto w-full max-w-[40rem] overflow-visible"
              onMouseEnter={() => setPausedByMouse(true)}
              onMouseLeave={() => setPausedByMouse(false)}
              role="img"
              aria-label={`Drive times from 19: ${category.places
                .map(([place, time]) => `${place} ${time}`)
                .join(", ")}`}
            >
              {/* The chosen category's slice, softly shaded */}
              <motion.path
                d={slicePath(active)}
                className="fill-rose/15"
                initial={false}
                animate={{ d: slicePath(active) }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />

              {/* Rings with their minute labels */}
              {rings.map((minutes) => (
                <g key={minutes}>
                  <circle
                    r={radiusFor(minutes)}
                    className="fill-none stroke-night/20"
                    strokeWidth={0.4}
                    strokeDasharray={minutes === 20 ? undefined : "1.5 1.5"}
                  />
                  <text
                    y={-radiusFor(minutes) - 1.5}
                    textAnchor="middle"
                    className="fill-night/50 text-[6px] sm:text-[3.4px]"
                  >
                    {minutes} min
                  </text>
                </g>
              ))}

              {/* Lines from 19 to the chosen category's places (they draw out) */}
              {dots
                .filter((dot) => dot.category === active)
                .map((dot) => (
                  <motion.line
                    key={`${active}-${dot.name}`}
                    x1={0}
                    y1={0}
                    x2={dot.x}
                    y2={dot.y}
                    className="stroke-rose-deep"
                    strokeWidth={0.5}
                    initial={reduceMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  />
                ))}

              {/* All places: faint dots, the chosen category's dots bigger with names */}
              {dots.map((dot) => {
                const lit = dot.category === active;
                const isHovered = hovered === dot.name;
                const onRight = dot.x >= 0;
                return (
                  <g
                    key={dot.name}
                    onMouseEnter={() => lit && setHovered(dot.name)}
                    onMouseLeave={() => setHovered(null)}
                    className={lit ? "cursor-default" : ""}
                  >
                    <motion.circle
                      cx={dot.x}
                      cy={dot.y}
                      initial={false}
                      animate={{ r: lit ? (isHovered ? 2.6 : 2) : 1 }}
                      className={lit ? "fill-rose-deep" : "fill-night/25"}
                    />
                    {lit && (
                      <motion.text
                        x={dot.x + (onRight ? 3.5 : -3.5)}
                        y={dot.y + 1.2}
                        textAnchor={onRight ? "start" : "end"}
                        className={`hidden text-[3.6px] sm:block ${isHovered ? "fill-rose-deep" : "fill-night"}`}
                        initial={reduceMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4, delay: 0.3 }}
                      >
                        {dot.name}
                        <tspan className="fill-ink/55" dx={1.5}>
                          {dot.time}
                        </tspan>
                      </motion.text>
                    )}
                  </g>
                );
              })}

              {/* 19 in the middle */}
              <circle r={CENTRE_RADIUS} className="fill-night" />
              <text
                textAnchor="middle"
                y={1.8}
                fontSize={5.5}
                className="fill-sand font-display"
              >
                19
              </text>

              <text
                y={97}
                textAnchor="middle"
                className="fill-night/45 text-[6px] sm:text-[3.2px]"
              >
                Minutes by road from 19
              </text>
            </svg>
          </div>
        </div>

        {/* The real location */}
        {/* The button under the map is centred on phones */}
        <Reveal className="mt-16 max-md:text-center">
          <iframe
            src={MAP_URL}
            title="Map showing the Globus Developers office in Puppalguda, Hyderabad"
            className="h-[360px] w-full border-0 md:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 bg-night px-6 py-3.5 font-medium text-sand transition hover:bg-night-deep active:scale-[0.98]"
          >
            <MapPin size={18} />
            View on Maps
          </a>
        </Reveal>
      </div>
    </section>
  );
}

// The shaded slice (a 60-degree wedge, from the 19 circle to the outer ring) for category k
function slicePath(k: number) {
  const start = ((-90 + k * 60 - 30) * Math.PI) / 180;
  const end = ((-90 + k * 60 + 30) * Math.PI) / 180;
  const p = (r: number, a: number) =>
    `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
  return [
    `M ${p(CENTRE_RADIUS, start)}`,
    `L ${p(OUTER_RADIUS, start)}`,
    `A ${OUTER_RADIUS} ${OUTER_RADIUS} 0 0 1 ${p(OUTER_RADIUS, end)}`,
    `L ${p(CENTRE_RADIUS, end)}`,
    `A ${CENTRE_RADIUS} ${CENTRE_RADIUS} 0 0 0 ${p(CENTRE_RADIUS, start)}`,
    "Z",
  ].join(" ");
}
