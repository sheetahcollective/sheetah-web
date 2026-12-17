// The visitor's rough area (city and state), from the headers Vercel adds to
// every request. No permission prompt, nothing stored: it's read and sent
// straight back to the visitor's own browser. Outside the U.S., or when
// running locally, it returns nothing and the site asks instead.

export const dynamic = "force-dynamic";

const decode = (v: string | null) => {
  if (!v) return undefined;
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
};

export function GET(req: Request) {
  const country = req.headers.get("x-vercel-ip-country") ?? undefined;
  const region = req.headers.get("x-vercel-ip-country-region") ?? undefined;
  const city = decode(req.headers.get("x-vercel-ip-city"));
  const body = country === "US" && city ? { country, region, city } : {};
  return Response.json(body, { headers: { "Cache-Control": "private, no-store" } });
}
