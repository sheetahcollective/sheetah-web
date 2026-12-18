import { NextResponse } from "next/server";
import { formsConnected, saveRow, toRow, type FormKind } from "@/lib/forms";

// POST /api/forms?kind=waitlist|event, with the form's fields. Saves one row in Supabase.
export async function POST(req: Request) {
  const kind = new URL(req.url).searchParams.get("kind") as FormKind | null;
  if (kind !== "waitlist" && kind !== "event") return NextResponse.json({ ok: false, error: "Unknown form." }, { status: 400 });
  if (!formsConnected()) return NextResponse.json({ ok: false, preview: true });
  let f: FormData;
  try {
    f = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Something went wrong. Please try again." }, { status: 400 });
  }
  // A hidden field people never see. Bots that fill it in get a quiet "thanks" and nothing is saved.
  if (typeof f.get("website_2") === "string" && (f.get("website_2") as string).length > 0) return NextResponse.json({ ok: true });
  const r = toRow(kind, f);
  if ("error" in r) return NextResponse.json({ ok: false, error: r.error }, { status: 400 });
  const saved = await saveRow(kind, r.row);
  if (!saved) return NextResponse.json({ ok: false, error: "That didn't save on my side. Please try again in a minute." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
