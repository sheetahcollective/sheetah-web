"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

/**
 * Mary, Dec 18: "people should be allowed to check out as a guest". Guest is the default:
 * an email for the receipt and booking details, no account and no password. A free account
 * stays optional. Payments aren't switched on yet, so nothing here is sent or saved.
 */
export function GuestCheckout() {
  const lines = useCart();
  if (!lines.length) return null;
  return (
    <section aria-labelledby="guest-h" className="card card-pad stack" style={{ gap: 14, marginBottom: 32 }}>
      <div className="row between" style={{ alignItems: "baseline", flexWrap: "wrap", gap: 8 }}>
        <h2 id="guest-h" className="ct" style={{ margin: 0 }}>Check out as a guest</h2>
        <p className="small" style={{ margin: 0 }}>
          Have a free account? <Link href="/member">Sign in</Link>
        </p>
      </div>
      <p className="small" style={{ margin: 0 }}>No account, no password. Just tell me where to send your receipt and booking details.</p>
      <form className="stack" style={{ gap: 12 }} onSubmit={(e) => e.preventDefault()}>
        <div className="grid g2" style={{ gap: 12 }}>
          <label className="stack" style={{ gap: 4 }}>
            <span className="small" style={{ fontWeight: 600 }}>Your name</span>
            <input name="name" autoComplete="name" className="input" />
          </label>
          <label className="stack" style={{ gap: 4 }}>
            <span className="small" style={{ fontWeight: 600 }}>Email for your receipt</span>
            <input name="email" type="email" autoComplete="email" className="input" />
          </label>
        </div>
        <button type="submit" className="btn btn-p" disabled aria-describedby="guest-note">Continue to payment</button>
        <p id="guest-note" className="small" style={{ margin: 0 }}>
          Payments switch on once Sheetah&apos;s business setup is done, so nothing is sent or saved yet. Want points and saved picks? You can make a
          free account after you check out.
        </p>
      </form>
    </section>
  );
}
