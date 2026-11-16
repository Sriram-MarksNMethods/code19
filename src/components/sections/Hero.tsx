import Image from "next/image";
import HeroSkyScene from "@/components/HeroSkyScene";
import Reveal from "@/components/Reveal";

// Key facts shown in the strip under the hero (from the CODE 19 panel of the Globus brochure)
const highlights = [
  { value: "4", label: "Acres" },
  { value: "2", label: "Towers" },
  { value: "57", label: "Floors" },
  { value: "G+7", label: "Clubhouse" },
  { value: "2,65,000+", label: "Sq. Ft. Amenities" },
];

export default function Hero() {
  return (
    <div id="top">
      {/* Scroll scene: the tower rising out of the clouds (see HeroSkyScene.tsx) */}
      <HeroSkyScene />

      {/*
        Key numbers, sitting straight on the clouds: this white "cloud bank" carries on from the
        clouds at the end of the scroll scene, and its bottom edge billows out over the page colour
        (the smoke image again, flipped upside down).
        "relative z-10" keeps it painted on top of the pinned scene behind it.
      */}
      <div className="relative z-10 bg-white">
        <dl className="mx-auto grid max-w-page grid-cols-2 gap-x-4 gap-y-10 px-4 pt-4 text-center sm:grid-cols-3 sm:px-6 lg:grid-cols-5 lg:px-8">
          {highlights.map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 0.08}
              className="flex flex-col-reverse last:col-span-2 sm:last:col-span-1"
            >
              <dt className="mt-2 text-sm text-ink/70">{item.label}</dt>
              <dd className="font-display text-3xl whitespace-nowrap text-night md:text-4xl xl:text-[2.75rem]">
                {item.value}
              </dd>
            </Reveal>
          ))}
        </dl>

        <div
          className="relative h-[50vw] bg-sand md:h-[22vw]"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,white_40%,transparent_90%)]" />
          <Image
            src="/images/hero-smoke-bed.webp"
            alt=""
            fill
            sizes="100vw"
            className="-scale-y-100 object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}
