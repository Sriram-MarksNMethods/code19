import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, DownloadSimple } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/Reveal";
import { BROCHURE_URL } from "@/data/contact";

// The page visitors land on after sending an enquiry (same wording as the main
// website's thank-you page). Everyone gets the "Download E-Brochure" button, whatever they
// picked in the form. Sending the enquiry unlocked the brochure (src/lib/unlock.ts); anyone
// who opens this page without enquiring is sent to the enquiry form by /api/brochure.
//
// It opens on the same sand colour as the curtain the form raises (ContactForm.tsx), and
// its content fades up in steps (Reveal), so the move from the form feels like one motion.

export const metadata: Metadata = {
  title: "Thank You | 19 by Globus Developers",
  description: "Thank you for getting in touch with us.",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-sand px-6 py-16 text-center">
      <Reveal className="mb-14">
        <Link href="/" aria-label="19 by Globus Developers, home">
          <Image
            src="/globus-logo-dark.svg"
            alt="Globus Developers"
            width={176}
            height={60}
            className="h-14 w-auto"
          />
        </Link>
      </Reveal>

      <Reveal delay={0.1}>
        <CheckCircle size={72} weight="light" className="mx-auto text-rose-deep" />
      </Reveal>

      <Reveal delay={0.2}>
        <h1 className="mt-8 font-display text-4xl text-night md:text-5xl lg:text-6xl">
          Thank You!
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/75 md:text-xl">
          We have received your enquiry. Our team will review your details and get
          back to you as soon as possible.
        </p>
      </Reveal>

      <Reveal
        delay={0.35}
        className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
      >
        <a
          href={BROCHURE_URL}
          download
          className="inline-flex items-center gap-2 bg-rose px-8 py-4 text-sm font-medium text-night transition hover:bg-night hover:text-sand active:scale-[0.98]"
        >
          <DownloadSimple size={18} />
          Download E-Brochure
        </a>
        <Link
          href="/"
          className="bg-night px-8 py-4 text-sm font-medium text-sand transition hover:bg-night-deep active:scale-[0.98]"
        >
          Return to Home
        </Link>
      </Reveal>
    </main>
  );
}
