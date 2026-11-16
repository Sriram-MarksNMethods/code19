// The investment points ("A home that holds its value"), used by the investment section.
// Each has a background photo (used where the section shows one photo per point). No tower
// exteriors here. PLACEHOLDER: free Unsplash stock photos and lorem ipsum.

import {
  ChartLineUp,
  Handshake,
  Path,
  ShieldCheck,
} from "@phosphor-icons/react";
import { RERA_NUMBER } from "@/data/contact";

export const investmentIntro = {
  title: "A FRONT-ROW ADDRESS TO WEST HYDERABAD'S GROWTH",
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. 19 places you within Neopolis, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
};

export const benefits = [
  {
    icon: ChartLineUp,
    title: "West Hyderabad's growth corridor",
    text: "Neopolis, Kokapet and the Financial District are where the city's new business and lifestyle districts are rising.",
    image: "/images/stock/skyline-dusk.webp", // stock placeholder
  },
  {
    icon: Handshake,
    title: "Demand from next door",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    image: "/images/stock/towers-evening.webp", // stock placeholder
  },
  {
    icon: Path,
    title: "Connected in every direction",
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    image: "/images/stock/city-aerial-dusk.webp", // stock placeholder
  },
  {
    icon: ShieldCheck,
    title: "Registered and transparent",
    text: `TG RERA no. ${RERA_NUMBER}. Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,
    image: "/images/stock/lobby-lounge.webp", // stock placeholder
  },
];
