"use client";

import { useId, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { PHONE_DISPLAY } from "@/data/contact";

/*
  The enquiry form, used in the contact section (variant "section") and the brochure
  pop-up (variant "popup"), always on a dark (night) card. Same props shape as the main
  main website's ContactForm, so it can be swapped for that component when this page moves
  into the main project.

  On a successful submission:
  - the server (/api/lead) records the lead and unlocks the brochure for this visitor
    (see src/lib/unlock.ts)
  - `onSuccess` is called, if given
  - the visitor is taken to the /thank-you page, where they can download the brochure
    (whatever they picked under "Purpose")

  The animation, step by step:
  1. Sending: the fields dim and lock, the button shows a spinner and "Sending...", and a
     thin progress line runs along the top of the form.
  2. Sent: the button turns sand and a tick draws itself next to "Sent".
  3. A sand-coloured curtain with the logo rises from the bottom and covers the screen,
     then the thank-you page opens on the same sand background and fades its content in.
  Visitors with "reduce motion" turned on go straight to the thank-you page.
*/

type Status = "idle" | "sending" | "sent" | "error";
type Errors = { name?: string; phone?: string; email?: string };

// Simple checks before sending. The server checks again in src/app/api/lead/route.ts.
function validate(name: string, phone: string, email: string): Errors {
  const errors: Errors = {};
  if (name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, "").slice(-10))) {
    errors.phone = "Please enter a valid 10-digit mobile number.";
  }
  if (email && !/^\S+@\S+\.\S+$/.test(email))
    errors.email = "Please enter a valid email address.";
  return errors;
}

const purposes = ["Site visit", "Download brochure", "General enquiry"];

// Styles shared by the fields. The form sits on a dark (night) card: light hairline fields,
// light text, rose accents.
const labelClass =
  "text-xs font-medium tracking-[0.14em] text-sand/70 uppercase";
const inputClass =
  "w-full border-0 border-b border-sand/25 bg-transparent px-0 py-1.5 text-base text-sand transition-colors focus:border-rose focus:outline-none md:py-2.5 md:text-lg";
const errorClass = "text-sm text-rose";

export default function ContactForm({
  variant = "section",
  interest = "Site visit",
  onSuccess,
}: {
  variant?: "popup" | "section";
  interest?: string;
  onSuccess?: () => void;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  // Unique ids, so the form can safely appear more than once on a page
  const id = useId();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const lead = {
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      interest: String(form.get("interest") ?? ""),
    };

    const foundErrors = validate(lead.name, lead.phone, lead.email);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    setStatus("sending");
    router.prefetch("/thank-you");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      onSuccess?.();
      if (reduceMotion) {
        router.push("/thank-you");
      } else {
        // Shows the tick and the curtain; the curtain opens the thank-you page when it has
        // covered the screen
        setStatus("sent");
      }
    } catch {
      setStatus("error");
    }
  }

  const sending = status === "sending";
  const sent = status === "sent";
  const busy = sending || sent;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={busy}
      // "popup" or "section": same props as the main site's form (handy for styling or analytics)
      data-variant={variant}
      className="relative grid gap-4 md:gap-7"
    >
      {/* Thin progress line along the top while sending */}
      {sending && (
        <div
          className="absolute -top-3 inset-x-0 h-0.5 overflow-hidden bg-sand/10"
          aria-hidden="true"
        >
          <motion.div
            className="h-full w-1/3 bg-rose"
            initial={{ x: "-100%" }}
            animate={{ x: "300%" }}
            transition={{ duration: 1.1, ease: "easeInOut", repeat: Infinity }}
          />
        </div>
      )}

      {/* The fields dim and lock while sending */}
      <fieldset
        disabled={busy}
        className={`grid gap-4 transition-opacity duration-300 md:gap-7 ${busy ? "opacity-50" : ""}`}
      >
        <div className="grid gap-1 md:gap-2">
          <label htmlFor={`${id}-name`} className={labelClass}>
            Full name
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            className={inputClass}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
          />
          {errors.name && (
            <p id={`${id}-name-error`} className={errorClass}>
              {errors.name}
            </p>
          )}
        </div>

        <div className="grid gap-1 md:gap-2">
          <label htmlFor={`${id}-phone`} className={labelClass}>
            Mobile number
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            className={inputClass}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
          />
          {errors.phone && (
            <p id={`${id}-phone-error`} className={errorClass}>
              {errors.phone}
            </p>
          )}
        </div>

        <div className="grid gap-1 md:gap-2">
          <label htmlFor={`${id}-email`} className={labelClass}>
            Email{" "}
            <span className="font-normal tracking-normal text-sand/45 normal-case">
              (optional)
            </span>
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
          />
          {errors.email && (
            <p id={`${id}-email-error`} className={errorClass}>
              {errors.email}
            </p>
          )}
        </div>

        {/* The purpose as tappable chips (radio buttons underneath). On phones the three
            share one line: smaller text, and each chip stretches to fill the row */}
        <div className="grid gap-2 md:gap-3">
          <p className={labelClass} id={`${id}-interest`}>
            Purpose
          </p>
          <div
            role="radiogroup"
            aria-labelledby={`${id}-interest`}
            className="flex gap-1.5 md:flex-wrap md:gap-2"
          >
            {purposes.map((purpose) => (
              <label key={purpose} className="flex-auto cursor-pointer md:flex-none">
                <input
                  type="radio"
                  name="interest"
                  value={purpose}
                  defaultChecked={purpose === interest}
                  className="peer sr-only"
                />
                <span className="block border border-sand/25 px-1.5 py-2 text-center text-xs whitespace-nowrap text-sand/80 transition-colors md:px-4 md:text-sm hover:border-sand/60 peer-checked:border-rose peer-checked:bg-rose peer-checked:text-night peer-focus-visible:ring-2 peer-focus-visible:ring-rose/60">
                  {purpose}
                </span>
              </label>
            ))}
          </div>
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={busy}
        className={`mt-1 flex items-center justify-center gap-3 px-6 py-3.5 font-medium md:mt-2 md:py-4 transition-colors duration-500 active:scale-[0.98] disabled:cursor-wait ${
          sent
            ? "bg-sand text-night"
            : "bg-rose text-night hover:bg-sand disabled:hover:bg-rose"
        }`}
      >
        {sent ? (
          <>
            {/* Tick that draws itself */}
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <motion.path
                d="M4 12.5l5 5L20 6.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              />
            </svg>
            Sent
          </>
        ) : sending ? (
          <>
            {/* Spinning ring */}
            <span
              className="h-4 w-4 animate-spin rounded-full border-2 border-current/30 border-t-current"
              aria-hidden="true"
            />
            Sending...
          </>
        ) : (
          "Submit"
        )}
      </button>
      {/* Tells screen reader users what is happening */}
      <p className="sr-only" role="status">
        {sending
          ? "Sending your details"
          : sent
            ? "Sent. Opening the thank-you page"
            : ""}
      </p>

      {status === "error" && (
        <p className={errorClass} role="alert">
          Something went wrong. Please try again or call us on {PHONE_DISPLAY}.
        </p>
      )}

      <p className="text-xs leading-relaxed text-sand/50">
        By submitting, you agree to be contacted by Globus Developers about 19
        by phone, SMS, WhatsApp or email.
      </p>

      {/* Step 3: the curtain. Placed straight into <body> so it covers the header and pop-ups */}
      {sent &&
        createPortal(
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-sand"
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            // Waits for the tick, rises, then opens the thank-you page
            transition={{ delay: 0.6, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            onAnimationComplete={() => router.push("/thank-you")}
            aria-hidden="true"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.5, ease: "easeOut" }}
            >
              <Image
                src="/globus-logo-dark.svg"
                alt=""
                width={176}
                height={60}
                className="h-14 w-auto"
              />
            </motion.div>
          </motion.div>,
          document.body,
        )}
    </form>
  );
}
