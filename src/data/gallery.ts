// Gallery photos. PLACEHOLDER: ChatGPT-generated stand-in images until the
// client's renders arrive. Captions are used as alt text and in the full-screen viewer.

export type GalleryPhoto = {
  src: string;
  caption: string;
  width: number;
  height: number;
};

// 12 photos: one full round of the mosaic pattern in GalleryMosaic.tsx, so the grid has no gaps
export const amenities: GalleryPhoto[] = [
  { src: "/images/gen/infinity-pool-high.webp", caption: "Lorem ipsum infinity pool", width: 1536, height: 1024 },
  { src: "/images/gen/gym-wood-high.webp", caption: "Lorem ipsum gym", width: 1672, height: 941 },
  { src: "/images/gen/media-room.webp", caption: "Lorem ipsum media room", width: 1536, height: 1024 },
  { src: "/images/gen/spa.webp", caption: "Lorem ipsum spa", width: 1254, height: 1254 },
  { src: "/images/gen/yoga-high.webp", caption: "Lorem ipsum yoga studio", width: 1536, height: 1024 },
  { src: "/images/gen/library-high.webp", caption: "Lorem ipsum library", width: 1024, height: 1536 },
  { src: "/images/gen/gym-cardio-high.webp", caption: "Lorem ipsum cardio zone", width: 1672, height: 941 },
  { src: "/images/gen/rooftop-pool.webp", caption: "Lorem ipsum rooftop pool", width: 1024, height: 1536 },
  { src: "/images/gen/boxing.webp", caption: "Lorem ipsum boxing studio", width: 1536, height: 1024 },
  { src: "/images/gen/pool-sunset-high.webp", caption: "Lorem ipsum pool deck", width: 1672, height: 941 },
  { src: "/images/gen/gym-view-high.webp", caption: "Lorem ipsum fitness centre", width: 1774, height: 887 },
  { src: "/images/gen/sky-lounge-night.webp", caption: "Lorem ipsum sky lounge", width: 1024, height: 1536 },
];

// 5 photos: one big tile and four small ones fill two rows exactly
export const interiors: GalleryPhoto[] = [
  { src: "/images/gen/living-room.webp", caption: "Lorem ipsum living room", width: 1536, height: 1024 },
  { src: "/images/gen/living-balcony.webp", caption: "Lorem ipsum living area", width: 1024, height: 1536 },
  { src: "/images/gen/lounge-high.webp", caption: "Lorem ipsum lounge", width: 1024, height: 1536 },
  { src: "/images/gen/lobby-lounge.webp", caption: "Lorem ipsum entrance lobby", width: 1024, height: 1536 },
  { src: "/images/gen/grand-lobby.webp", caption: "Lorem ipsum grand lobby", width: 1536, height: 1024 },
];
