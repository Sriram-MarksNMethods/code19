"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

// Smooth, eased scrolling for the whole page (Lenis). The page still scrolls natively
// underneath, so the scroll animations (Motion's useScroll) keep working as before.
// - anchors: #links (menu, "Enquire now!") glide to their section. Lenis honours the
//   CSS scroll-padding-top in globals.css, so headings stop just below the fixed header
// - visitors with "reduce motion" turned on get normal, instant scrolling (Lenis default)
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReactLenis root options={{ lerp: 0.1, anchors: true }}>
      {children}
    </ReactLenis>
  );
}
