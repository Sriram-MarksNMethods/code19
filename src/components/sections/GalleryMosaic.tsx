"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import GalleryViewer from "@/components/GalleryViewer";
import { amenities, interiors } from "@/data/gallery";

/*
  Gallery: two tabs (Amenities / Interiors) above a grid of mixed-size photos.
  Clicking a photo opens it full screen with its caption (GalleryViewer).
  Only the first 12 photos show at first (5 on phones and tablets, to keep the campaign
  page short); "Load more" adds 12 more each time.
*/

const tabs = [
  { name: "Amenities", photos: amenities },
  { name: "Interiors", photos: interiors },
];

// Size of each tile, by position; the pattern repeats every 12 photos. 12 tiles fill
// 4 columns x 5 rows on large screens and 2 columns on phones with no gaps
// (so do the first 5 alone, which is what the Interiors tab uses).
const tileSizes = [
  "col-span-2 lg:row-span-2",
  "",
  "",
  "",
  "",
  "lg:row-span-2",
  "lg:col-span-2",
  "lg:row-span-2",
  "",
  "",
  "lg:col-span-2",
  "col-span-2",
];

// One full tile pattern per step, so the grid never ends with a gap
const PHOTOS_PER_STEP = tileSizes.length;
// Phones and tablets (2 columns) start with the first 5: one wide photo + 2 rows of 2,
// which also leaves no gap. Each "Load more" then adds a full pattern on top.
const PHOTOS_FIRST_ON_PHONES = 5;

export default function GalleryMosaic() {
  const [tabIndex, setTabIndex] = useState(0);
  const [openPhoto, setOpenPhoto] = useState<number | null>(null);
  const [loadMoreClicks, setLoadMoreClicks] = useState(0);
  const photos = tabs[tabIndex].photos;
  const shownCount = PHOTOS_PER_STEP * (loadMoreClicks + 1);
  const shownCountOnPhones =
    PHOTOS_FIRST_ON_PHONES + PHOTOS_PER_STEP * loadMoreClicks;
  const shownPhotos = photos.slice(0, shownCount);

  return (
    <section id="gallery" className="bg-night py-16 text-sand md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[2.5rem] leading-tight md:text-5xl">Gallery</h2>
          <div className="flex gap-2">
            {tabs.map((tab, index) => (
              <button
                key={tab.name}
                type="button"
                onClick={() => {
                  setTabIndex(index);
                  setLoadMoreClicks(0);
                }}
                aria-pressed={tabIndex === index}
                className={`border px-5 py-2.5 text-sm font-medium transition active:scale-[0.98] ${
                  tabIndex === index
                    ? "border-rose bg-rose text-night"
                    : "border-sand/25 text-sand/80 hover:border-sand/60 hover:text-sand"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* key: the grid fades in again when the tab changes */}
        <motion.div
          key={tabIndex}
          className="mt-8 grid auto-rows-[10rem] grid-flow-dense grid-cols-2 gap-2 sm:auto-rows-[14rem] lg:mt-10 lg:grid-cols-4 lg:auto-rows-[15rem]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {shownPhotos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setOpenPhoto(index)}
              className={`group relative cursor-zoom-in overflow-hidden text-left outline-none focus-visible:ring-2 focus-visible:ring-rose ${tileSizes[index % tileSizes.length]} ${
                index >= shownCountOnPhones ? "max-lg:hidden" : ""
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-105"
              />
            </button>
          ))}
        </motion.div>

        {/* Shown on each screen size only while that size still has photos to add */}
        {shownCountOnPhones < photos.length && (
          <div
            className={`mt-8 flex justify-center lg:mt-10 ${
              shownCount < photos.length ? "" : "lg:hidden"
            }`}
          >
            <button
              type="button"
              onClick={() => setLoadMoreClicks(loadMoreClicks + 1)}
              className="border border-sand/25 px-8 py-3 text-sm font-medium text-sand/80 transition hover:border-sand/60 hover:text-sand active:scale-[0.98]"
            >
              Load more
            </button>
          </div>
        )}
      </div>

      <GalleryViewer
        photos={shownPhotos}
        index={openPhoto}
        onChange={setOpenPhoto}
        onClose={() => setOpenPhoto(null)}
      />
    </section>
  );
}
