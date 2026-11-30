import { MapPin } from "@phosphor-icons/react/ssr";
import { HMDA_APPROVAL, RERA_NUMBER, SITE_ADDRESS } from "@/data/contact";

/*
  The page footer: two columns (approvals, site address), then the disclaimer and copyright.
  Logo, sales phone/email, corporate office and the developer name were removed on request.
  On phones the columns stack.
*/
export default function FooterTidy() {
  return (
    // Extra bottom padding on phones so the fixed call bar never covers the text
    <footer className="bg-night pb-24 text-sand md:pb-10">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 pt-14 text-sm sm:grid-cols-2 lg:gap-10">
          {/* Approvals */}
          <dl className="space-y-4">
            <div>
              <dt className="font-medium">TG RERA registration</dt>
              <dd className="mt-2 text-lg font-medium tracking-wide text-rose">{RERA_NUMBER}</dd>
            </div>
            <div>
              <dt className="font-medium">HMDA approval</dt>
              <dd className="mt-2 text-sand/70">{HMDA_APPROVAL}</dd>
            </div>
          </dl>

          {/* Addresses */}
          <div>
            <h2 className="font-medium">Site address</h2>
            <p className="mt-3 flex gap-3 leading-relaxed text-sand/70">
              <MapPin size={18} className="mt-0.5 shrink-0 text-rose" />
              {SITE_ADDRESS}
            </p>
          </div>
        </div>

        {/* Legal */}
        <div className="mt-14 border-t border-sand/15 pt-8 text-xs leading-relaxed text-sand/50">
          <p>
            Disclaimer: All images are for illustrative purposes only and do not represent the
            actual size, features, specifications, fittings or furnishings. Areas are in square
            feet and approximate. Information is subject to change without notice at the
            developer&apos;s discretion. Travel times are indicative.
          </p>
          <p className="mt-4">&copy; {new Date().getFullYear()}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
