import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/Reveal";

// The page visitors land on after sending an enquiry (same wording as the main
// website's thank-you page). No brochure download: removed on request.
//
// It opens on the same sand colour as the curtain the form raises (ContactForm.tsx), and
// its content fades up in steps (Reveal), so the move from the form feels like one motion.

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thank you for getting in touch with us.",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-sand px-6 py-16 text-center">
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
