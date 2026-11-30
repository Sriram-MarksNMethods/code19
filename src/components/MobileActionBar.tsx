"use client";

import { ChatCircleText } from "@phosphor-icons/react";
import { openBrochurePopup } from "@/components/BrochureButton";

// Sticky bar at the bottom of the screen on phones only (hidden from "md" and up): one
// full-width "Enquire" button that opens the enquiry pop-up (the same one as the floating
// "Enquire now" button). Call and WhatsApp were removed on request (no phone numbers on the page).
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden">
      <button
        type="button"
        onClick={openBrochurePopup}
        aria-haspopup="dialog"
        className="flex w-full items-center justify-center gap-2 bg-rose py-3.5 text-sm font-medium text-night active:bg-sand"
      >
        <ChatCircleText size={18} />
        Enquire
      </button>
    </div>
  );
}
