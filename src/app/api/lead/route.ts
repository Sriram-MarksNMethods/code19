// Receives the enquiry form (POST /api/lead).
//
// Right now it only checks the data and logs it on the server. A successful enquiry also
// unlocks the brochure for this visitor (src/lib/unlock.ts).
// TODO: send the lead to the sales team, for example to the same EmailJS / Pabbly
// webhook the main website uses, or to your CRM.

import { grantUnlock } from "@/lib/unlock";

export async function POST(request: Request) {
  const lead = await request.json().catch(() => null);

  const name = String(lead?.name ?? "").trim();
  const phone = String(lead?.phone ?? "")
    .replace(/\D/g, "")
    .slice(-10);

  if (name.length < 2 || !/^[6-9]\d{9}$/.test(phone)) {
    return Response.json(
      { ok: false, message: "Invalid name or phone" },
      { status: 400 },
    );
  }

  console.log("New 19 lead:", {
    name,
    phone,
    email: lead?.email ?? "",
    interest: lead?.interest ?? "",
    receivedAt: new Date().toISOString(),
  });

  await grantUnlock();
  return Response.json({ ok: true });
}
