import Image from "next/image";
import { Envelope, MapPin, Phone } from "@phosphor-icons/react/ssr";
import {
  EMAIL,
  HMDA_APPROVAL,
  OFFICE_ADDRESS,
  PHONE_DISPLAY,
  PHONE_LINK,
  RERA_NUMBER,
  SITE_ADDRESS,
} from "@/data/contact";

/*
  The page footer: logo, then one row of four equal columns (approvals, site address,
  corporate office, sales contacts), all starting on the same line.
  On phones the columns stack with the approvals and contacts first.
*/
export default function FooterTidy() {
  return (
    // Extra bottom padding on phones so the fixed call bar never covers the text
    <footer className="bg-night pb-24 text-sand md:pb-10">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
        <div className="border-t border-sand/15 pt-14">
          <Image
            src="/globus-logo-light.svg"
            alt="Globus Developers"
            width={176}
            height={60}
            className="h-12 w-auto md:h-14"
          />
        </div>

        <div className="mt-10 grid gap-10 text-sm sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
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

          {/* Contact (second on phones, last on large screens) */}
          <div className="lg:order-last">
            <h2 className="font-medium">Sales enquiries</h2>
            <ul className="mt-3 space-y-3 text-sand/70">
              <li>
                <a href={PHONE_LINK} className="flex items-center gap-3 hover:text-sand">
                  <Phone size={18} className="shrink-0 text-rose" />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 hover:text-sand">
                  <Envelope size={18} className="shrink-0 text-rose" />
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>

          {/* Addresses */}
          <div>
            <h2 className="font-medium">Site address</h2>
            <p className="mt-3 flex gap-3 leading-relaxed text-sand/70">
              <MapPin size={18} className="mt-0.5 shrink-0 text-rose" />
              {SITE_ADDRESS}
            </p>
          </div>
          <div>
            <h2 className="font-medium">Corporate office</h2>
            <p className="mt-3 flex gap-3 leading-relaxed text-sand/70">
              <MapPin size={18} className="mt-0.5 shrink-0 text-rose" />
              {OFFICE_ADDRESS}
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
          <p className="mt-4">&copy; {new Date().getFullYear()} Globus Developers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
