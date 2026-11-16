"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { List, Phone, X } from "@phosphor-icons/react";
import { PHONE_DISPLAY, PHONE_LINK } from "@/data/contact";

const links = [
  { label: "Highlights", href: "#highlights" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Floor Plans", href: "#floor-plans" },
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
  // Over the light sky the header uses dark text; once solid (dark teal) it uses light text
  const linkColor = solid ? "text-sand/80 hover:text-sand" : "text-night/80 hover:text-night";

  return (
    <header
      // z-50 while the menu is open, so it also covers the phone call bar at the bottom
      className={`fixed inset-x-0 top-0 transition-colors duration-300 ${menuOpen ? "z-50" : "z-40"} ${
        solid ? "bg-night shadow-[0_8px_30px_rgb(0_34_46/0.25)]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-page items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" aria-label="19 by Globus Developers, back to top" className="shrink-0">
          {/* Globus logo: the dark version over the light sky, the light version on the dark header */}
          <Image
            src={solid ? "/globus-logo-light.svg" : "/globus-logo-dark.svg"}
            alt="Globus Developers"
            width={132}
            height={45}
            className="h-9 w-auto md:h-10"
          />
        </a>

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

        <div className="hidden items-center gap-6 lg:flex">
          <a
            href={PHONE_LINK}
            className={`flex items-center gap-2 text-sm transition-colors ${linkColor}`}
          >
            <Phone size={18} />
            {PHONE_DISPLAY}
          </a>
          <a
            href="#enquire"
            className="bg-rose px-5 py-2.5 text-sm font-medium text-night transition hover:bg-sand active:scale-[0.98]"
          >
            Enquire now!
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className={`p-2 lg:hidden ${solid ? "text-sand" : "text-night"}`}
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
              <a
                href={PHONE_LINK}
                className="flex items-center justify-center gap-2 py-2 text-sand/80"
              >
                <Phone size={18} />
                {PHONE_DISPLAY}
              </a>
              <a
                href="#enquire"
                onClick={closeMenu}
                className="block bg-rose px-5 py-4 text-center font-medium text-night active:scale-[0.98]"
              >
                Enquire now!
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
