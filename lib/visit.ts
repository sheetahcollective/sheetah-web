/** Tags a link so the business can see Sheetah sent the visit. */
export function tagged(url: string): string {
  try {
    const u = new URL(url);
    u.searchParams.set("utm_source", "sheetah");
    u.searchParams.set("utm_medium", "referral");
    return u.toString();
  } catch {
    return url;
  }
}
