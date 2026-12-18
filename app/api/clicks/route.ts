// Counts one click-through to a business's website. Sent by the browser with sendBeacon as the
// visitor leaves, so it never slows the link down. See lib/clicks.ts.

import { toClickRow } from "@/lib/clicks";
import { saveRow } from "@/lib/forms";

export async function POST(req: Request) {
  let body: unknown = null;
  try {
    body = JSON.parse((await req.text()).slice(0, 4000));
  } catch {
    return new Response(null, { status: 400 });
  }
  const row = toClickRow(body);
  if (!row) return new Response(null, { status: 400 });
  await saveRow("click", row);
  return new Response(null, { status: 204 });
}
