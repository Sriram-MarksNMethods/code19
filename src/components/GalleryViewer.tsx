"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { CaretLeft, CaretRight, X } from "@phosphor-icons/react";
import type { GalleryPhoto } from "@/data/gallery";

/*
  Full-screen photo viewer for the gallery. Open it by passing the index of a photo;
  `index = null` means closed. Arrows, arrow keys and swiping move between photos;
  the X, Escape or a click on the dark background close it. The page behind it
  doesn't scroll while it is open.

  It is placed straight into <body> (a portal), because the sections sit in their own
  layer (page.tsx, "relative z-10") and the viewer must cover the header as well.
*/
export default function GalleryViewer({
  photos,
  index,
  onChange,
  onClose,
}: {
  photos: GalleryPhoto[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const open = index !== null;
  // false during the server render, true in the browser (the portal needs document.body)
  const inBrowser = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const photo = open ? photos[index] : null;

  // Wraps around at both ends
  function go(step: number) {
    if (index === null) return;
    onChange((index + step + photos.length) % photos.length);
  }

  // Keyboard: Escape closes, arrow keys move
  useEffect(() => {
    if (!open) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  // When it opens: stop the page scrolling and move focus into the viewer
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    closeRef.current?.focus();
    return () => {
      lenis?.start();
    };
  }, [open, lenis]);

  const buttonClass =
    "grid h-12 w-12 place-items-center rounded-full bg-sand/10 text-sand transition hover:bg-sand/20 active:scale-95";

  if (!inBrowser) return null;

  return createPortal(
    <AnimatePresence>
      {photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption}
          className="fixed inset-0 z-50 flex flex-col bg-night-deep"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <div className="flex justify-end p-4">
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className={buttonClass}>
              <X size={22} />
            </button>
          </div>

          {/* The photo. Drag or swipe sideways to move to the next one */}
          <div className="relative flex-1" onClick={(event) => event.stopPropagation()}>
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={photo.src}
                className="absolute inset-0 mx-4 cursor-grab active:cursor-grabbing md:mx-24"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1);
                  if (info.offset.x > 80) go(-1);
                }}
              >
                <Image src={photo.src} alt={photo.caption} fill sizes="100vw" className="pointer-events-none object-contain" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className="flex items-center justify-between gap-4 p-4 text-sand md:px-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={buttonClass}>
              <CaretLeft size={22} />
            </button>
            <p className="text-center">
              {photo.caption}
              <span className="ml-3 text-sm text-sand/50">
                {index! + 1} / {photos.length}
              </span>
            </p>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className={buttonClass}>
              <CaretRight size={22} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
