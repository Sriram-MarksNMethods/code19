"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { DownloadSimple, X } from "@phosphor-icons/react";
import ContactForm from "@/components/ContactForm";

/*
  Floating "Download brochure" button, bottom right, tablets and desktop only (on phones
  the Call / WhatsApp bar has its own "Brochure" button that opens the same pop-up). It hides while the floor plans or the contact
  section's form are on screen: both have their own button for the same thing, and on phones
  it would cover them. Clicking it opens a pop-up with the same
  enquiry form as the contact section, with "Download brochure" picked. Sending the form
  opens the thank-you page, where the brochure can be downloaded.

  Other sections open the same pop-up by calling openBrochurePopup() (used by the floor
  plans' "Download floor plan" button). It sends a browser event that this component
  listens for, so the sections don't need to be wired to each other.

  The pop-up closes with the X, Escape or a click on the dark background. The page
  behind it doesn't scroll while it is open. Like the gallery viewer, it is placed straight
  into <body> (a portal) so it covers the header too.
*/
const OPEN_EVENT = "plot19:open-brochure";

export function openBrochurePopup() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export default function BrochureButton() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  // false during the server render, true in the browser (the portal needs document.body)
  const inBrowser = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  // Hide the button while the floor plans or the contact form are on screen
  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setHidden(visible.size > 0);
    });
    for (const id of ["floor-plans", "enquire-form"]) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  // Other sections can open the pop-up (see openBrochurePopup above)
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  // Escape closes
  useEffect(() => {
    if (!open) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  // When it opens: stop the page scrolling and move focus into the pop-up
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    closeRef.current?.focus();
    return () => {
      lenis?.start();
    };
  }, [open, lenis]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        // Hidden (and not focusable) while the floor plans or the contact form are on screen
        inert={hidden}
        className={`fixed right-6 bottom-6 z-40 inline-flex items-center gap-2 bg-rose px-5 py-3.5 text-sm font-medium text-night shadow-[0_12px_32px_rgb(0_0_0/0.3)] transition duration-300 hover:bg-sand active:scale-[0.98] max-md:hidden ${
          hidden ? "pointer-events-none translate-y-4 opacity-0" : ""
        }`}
      >
        <DownloadSimple size={18} />
        Download brochure
      </button>

      {inBrowser &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center bg-night-deep/80 p-3 md:p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setOpen(false)}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="brochure-popup-title"
                  // Lets the pop-up scroll on short screens while the page is stopped
                  data-lenis-prevent
                  className="relative max-h-full w-full max-w-lg overflow-y-auto border border-sand/15 bg-night-deep px-4 py-5 text-sand shadow-[0_24px_60px_rgb(0_0_0/0.45)] md:p-10"
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(event) => event.stopPropagation()}
                >
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close"
                    className="absolute top-2 right-2 grid h-10 w-10 md:top-4 md:right-4 place-items-center text-sand/70 transition hover:text-sand"
                  >
                    <X size={22} />
                  </button>
                  <h2
                    id="brochure-popup-title"
                    className="pr-10 font-display text-3xl leading-tight md:text-5xl"
                  >
                    Download the brochure
                  </h2>
                  <p className="mt-2 mb-4 text-sm leading-relaxed text-sand/75 md:mt-3 md:mb-8 md:text-base">
                    Share your details to get the brochure with the detailed
                    floor plans of all four towers.
                  </p>
                  <ContactForm variant="popup" interest="Download brochure" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
