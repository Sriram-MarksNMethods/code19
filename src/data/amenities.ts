// Amenities, one entry per zone, in order from low to high. Used by the amenities section.
// Each zone has photos (the first one is the main photo) and its list of amenities.
// PLACEHOLDER: free Unsplash stock photos and lorem ipsum until the amenity plan arrives.
// The brochure only gives: a G+7 clubhouse and 2,65,000+ sq. ft. of ultra-luxury amenities.

export type AmenityZone = {
  name: string;
  text?: string;
  images: { src: string; alt: string }[];
  amenities: string[];
};

export const zones: AmenityZone[] = [
  {
    name: "THE CLUBHOUSE",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    images: [
      { src: "/images/stock/grand-lobby.webp", alt: "Grand lobby with lounge seating" },
      { src: "/images/stock/media-room.webp", alt: "Media room with a large screen" },
      { src: "/images/stock/lounge.webp", alt: "Lounge with large windows" },
    ],
    amenities: [
      "Lorem ipsum dolor",
      "Consectetur adipiscing",
      "Sed do eiusmod",
      "Tempor incididunt",
      "Ut labore et dolore",
      "Magna aliqua",
    ],
  },
  {
    name: "LOREM WELLNESS",
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    images: [
      { src: "/images/stock/gym-city-view.webp", alt: "Gym with a city view" },
      { src: "/images/stock/yoga.webp", alt: "Yoga studio" },
      { src: "/images/stock/spa.webp", alt: "Spa with a plunge pool" },
    ],
    amenities: [
      "Lorem ipsum dolor",
      "Sit amet consectetur",
      "Adipiscing elit",
      "Sed do eiusmod",
      "Tempor incididunt",
      "Labore et dolore",
    ],
  },
  {
    name: "IPSUM SKY LEVEL",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    images: [
      { src: "/images/stock/pool-sunset.webp", alt: "Pool deck at sunset" },
      { src: "/images/stock/city-night.webp", alt: "City lights at night" },
      { src: "/images/stock/city-twilight.webp", alt: "City skyline at twilight" },
    ],
    amenities: [
      "Lorem ipsum dolor",
      "Consectetur elit",
      "Sed do eiusmod",
      "Magna aliqua",
    ],
  },
];
