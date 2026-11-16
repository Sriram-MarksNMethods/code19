// The "pass" that unlocks the brochure. SERVER ONLY: never import this
// into a "use client" file.
//
// How it works:
// - When someone submits an enquiry (/api/lead), the server gives their browser a cookie
//   holding an expiry time and a signature: "expiry.signature".
// - The signature is made from the expiry time with a secret key (LINQ_UNLOCK_SECRET in
//   .env.local). Without the key nobody can make a valid signature, so the cookie can't be
//   faked or extended by editing it.
// - The protected route (/api/brochure) checks the cookie with isUnlocked(). The floor plans
//   on the page are never unlocked; visitors get them from the brochure.

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "plot19_unlock";
const THIRTY_DAYS_IN_SECONDS = 60 * 60 * 24 * 30;

function getSecret() {
  const secret = process.env.LINQ_UNLOCK_SECRET;
  if (secret) return secret;
  // A missing key in production would let anyone unlock by guessing it, so refuse.
  if (process.env.NODE_ENV === "production") {
    throw new Error("LINQ_UNLOCK_SECRET is not set");
  }
  console.warn("LINQ_UNLOCK_SECRET is not set; using a development-only key.");
  return "development-only-key";
}

function sign(value: string) {
  return createHmac("sha256", getSecret()).update(value).digest("hex");
}

// Gives this visitor the pass (call from a Route Handler after a successful enquiry)
export async function grantUnlock() {
  const expires = String(Date.now() + THIRTY_DAYS_IN_SECONDS * 1000);
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: THIRTY_DAYS_IN_SECONDS,
    path: "/",
  });
}

// True when this visitor has a valid, unexpired pass
export async function isUnlocked() {
  const cookieStore = await cookies();
  const value = cookieStore.get(COOKIE_NAME)?.value;
  if (!value) return false;

  const [expires, signature] = value.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;

  const expected = Buffer.from(sign(expires));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
