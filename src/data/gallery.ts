// Gallery photos. PLACEHOLDER: free Unsplash stock photos (Unsplash License) until the
// client's 19 renders arrive. Captions are used as alt text and in the full-screen viewer.

export type GalleryPhoto = {
  src: string;
  caption: string;
  width: number;
  height: number;
};

// 12 photos: one full round of the mosaic pattern in GalleryMosaic.tsx, so the grid has no gaps
export const amenities: GalleryPhoto[] = [
  { src: "/images/stock/infinity-pool.webp", caption: "Lorem ipsum infinity pool", width: 2000, height: 1328 },
  { src: "/images/stock/gym-wood.webp", caption: "Lorem ipsum gym", width: 2000, height: 1125 },
  { src: "/images/stock/media-room.webp", caption: "Lorem ipsum media room", width: 2000, height: 1500 },
  { src: "/images/stock/spa.webp", caption: "Lorem ipsum spa", width: 2000, height: 2000 },
  { src: "/images/stock/yoga.webp", caption: "Lorem ipsum yoga studio", width: 2000, height: 1236 },
  { src: "/images/stock/library.webp", caption: "Lorem ipsum library", width: 1333, height: 2000 },
  { src: "/images/stock/gym-treadmills.webp", caption: "Lorem ipsum cardio zone", width: 2000, height: 1125 },
  { src: "/images/stock/rooftop-pool.webp", caption: "Lorem ipsum rooftop pool", width: 1333, height: 2000 },
  { src: "/images/stock/boxing-studio.webp", caption: "Lorem ipsum boxing studio", width: 2000, height: 1335 },
  { src: "/images/stock/pool-sunset.webp", caption: "Lorem ipsum pool deck", width: 2000, height: 1125 },
  { src: "/images/stock/gym-city-view.webp", caption: "Lorem ipsum fitness centre", width: 2000, height: 1125 },
  { src: "/images/stock/night-view.webp", caption: "Lorem ipsum sky lounge", width: 1333, height: 2000 },
];

// 5 photos: one big tile and four small ones fill two rows exactly
export const interiors: GalleryPhoto[] = [
  { src: "/images/stock/living-room.webp", caption: "Lorem ipsum living room", width: 2000, height: 1250 },
  { src: "/images/stock/living-room-garden.webp", caption: "Lorem ipsum living area", width: 1413, height: 2000 },
  { src: "/images/stock/lounge.webp", caption: "Lorem ipsum lounge", width: 1599, height: 2000 },
  { src: "/images/stock/lobby-lounge.webp", caption: "Lorem ipsum entrance lobby", width: 1585, height: 2000 },
  { src: "/images/stock/grand-lobby.webp", caption: "Lorem ipsum grand lobby", width: 2000, height: 1200 },
];
