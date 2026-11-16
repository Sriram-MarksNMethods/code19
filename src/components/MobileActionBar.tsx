"use client";

import { DownloadSimple, Phone, WhatsappLogo } from "@phosphor-icons/react";
import { openBrochurePopup } from "@/components/BrochureButton";
import { PHONE_LINK, WHATSAPP_LINK } from "@/data/contact";

// Sticky bar at the bottom of the screen on phones only (hidden from "md" and up).
// Most real-estate leads on mobile come from a quick call or WhatsApp. The third button
// opens the brochure pop-up (the same one as the floating brochure button).
// Colours alternate navy / rose / navy so the three buttons read as separate.
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 bg-night text-sm md:hidden">
      <a
        href={PHONE_LINK}
        className="flex items-center justify-center gap-2 bg-night py-3.5 font-medium text-sand active:bg-night-deep"
      >
        <Phone size={18} />
        Call
      </a>
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-rose py-3.5 font-medium text-night active:bg-sand"
      >
        <WhatsappLogo size={18} />
        WhatsApp
      </a>
      <button
        type="button"
        onClick={openBrochurePopup}
        aria-haspopup="dialog"
        aria-label="Download brochure"
        className="flex items-center justify-center gap-2 bg-night py-3.5 font-medium text-sand active:bg-night-deep"
      >
        <DownloadSimple size={18} />
        Brochure
      </button>
    </div>
  );
}
