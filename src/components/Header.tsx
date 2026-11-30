"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { List, X } from "@phosphor-icons/react";
import { openBrochurePopup } from "@/components/BrochureButton";

const links = [
  { label: "Highlights", href: "#highlights" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lenis = useLenis();

  // While the full-screen phone menu is open: the page behind doesn't scroll, Escape closes it
  useEffect(() => {
    if (!menuOpen) return;
    lenis?.stop();
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      lenis?.start();
    };
  }, [menuOpen, lenis]);

  // A menu link was tapped: scrolling is switched back on straight away, so the smooth
  // scroll to the section (Lenis, which handles the click right after this) can run
  function closeMenu() {
    lenis?.start();
    setMenuOpen(false);
  }

  // Stay transparent over the sky scene, then switch to a solid header once the scene is over
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const scene = document.querySelector<HTMLElement>("[data-hero-scene]");
    // The scene is covered once the page below it (which overlaps its last screen) reaches the top
    const sceneEnd = scene ? scene.offsetHeight - 2 * window.innerHeight : 80;
    const isPastHero = y > Math.max(80, sceneEnd);
    if (isPastHero !== scrolled) setScrolled(isPastHero);
  });

  const solid = scrolled || menuOpen;
  // Over the blue/pink hero sky the header uses white text (soft shadow so it reads over the
  // clouds); once solid (dark teal) it uses light sand text
  const linkColor = solid
    ? "text-sand/80 hover:text-sand"
    : "text-white/90 [text-shadow:0_1px_8px_rgb(20_30_80/0.35)] hover:text-white";

  return (
    <header
      // z-50 while the menu is open, so it also covers the phone call bar at the bottom
      className={`fixed inset-x-0 top-0 transition-colors duration-300 ${menuOpen ? "z-50" : "z-40"} ${
        solid ? "bg-night shadow-[0_8px_30px_rgb(0_34_46/0.25)]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-page items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Empty slot where the logo was (logo removed on request); keeps the nav in place */}
        <div className="w-[132px] shrink-0" aria-hidden="true" />

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors ${linkColor}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Empty slot where the phone number was (removed on request); keeps the nav centred */}
        <div className="hidden w-[132px] shrink-0 lg:block" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className={`p-2 lg:hidden ${solid ? "text-sand" : "text-white"}`}
        >
          {menuOpen ? <X size={26} /> : <List size={26} />}
        </button>
      </div>

      {/* Phone and tablet menu: covers the whole screen below the header bar.
          Links at the top, the phone number and the enquiry button at the bottom. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="fixed inset-x-0 bottom-0 top-18 flex flex-col overflow-y-auto border-t border-sand/10 bg-night px-4 pb-6 sm:px-6 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="py-6">
              {links.map((link, index) => (
                <motion.li
                  key={link.href}
                  className="border-b border-sand/10"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 + index * 0.05, ease: "easeOut" }}
                >
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="block py-4 font-display text-3xl text-sand active:text-rose"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* Pinned to the bottom of the screen */}
            <div className="mt-auto grid gap-4">
              {/* Opens the enquiry pop-up (the contact section was removed on request) */}
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  openBrochurePopup();
                }}
                aria-haspopup="dialog"
                className="block bg-rose px-5 py-4 text-center font-medium text-night active:scale-[0.98]"
              >
                Enquire now!
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
