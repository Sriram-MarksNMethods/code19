// GET /api/brochure: the brochure PDF as a download (gated, it contains the floor plans).
// The PDF lives in private/, outside the public folder. Visitors who haven't sent an
// enquiry yet are sent to the enquiry form instead.

import { readFile } from "node:fs/promises";
import path from "node:path";
import { isUnlocked } from "@/lib/unlock";

export async function GET(request: Request) {
  if (!(await isUnlocked())) {
    return Response.redirect(new URL("/#enquire", request.url), 303);
  }

  const file = await readFile(
    path.join(process.cwd(), "private", "code-19-brochure.pdf"),
  );
  return new Response(file, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'attachment; filename="code-19-brochure.pdf"',
      "Cache-Control": "private, no-store",
    },
  });
}
