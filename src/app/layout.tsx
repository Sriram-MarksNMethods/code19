import type { Metadata } from "next";
import localFont from "next/font/local";
import { Libre_Caslon_Text, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

// Brand heading font
const lostaMasta = localFont({
  src: [
    { path: "../fonts/LostaMasta-Light.otf", weight: "300" },
    { path: "../fonts/LostaMasta-Regular.otf", weight: "400" },
  ],
  variable: "--font-losta-masta",
  display: "swap",
});

// Clean sans-serif for body text, labels and forms
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

// Classic serif for the EOI badge in the hero (close to the serif on the client's EOI creative)
const libreCaslon = Libre_Caslon_Text({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-libre-caslon",
  display: "swap",
});

export const metadata: Metadata = {
    title: "Ultra-Luxury Residences in Neopolis, Hyderabad",
  description:
    "Ultra-luxury residences from 2,450 to 5,520 sq. ft. in two 57-floor towers on 4 acres in Neopolis, with a G+7 clubhouse and 2,65,000+ sq. ft. of amenities.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${lostaMasta.variable} ${outfit.variable} ${libreCaslon.variable}`}>
      <body className="font-sans antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
