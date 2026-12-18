"use client";

import { Pic } from "@/components/Pic";
import Link from "next/link";
import { clearCart, removeFromCart, setQty, useCart } from "@/lib/cart";
import { itemById, money } from "@/lib/sample/catalog";
import { Tbd } from "@/components/Tbd";
import { JoinPrompt } from "@/components/JoinPrompt";

export function CartView({ checkout = false, signedIn = false }: { checkout?: boolean; signedIn?: boolean }) {
  const lines = useCart()
    .map((l) => ({ ...l, item: itemById(l.id) }))
    .filter((l): l is typeof l & { item: NonNullable<typeof l.item> } => Boolean(l.item));
  const subtotal = lines.reduce((n, l) => n + l.item.price * l.qty, 0);
  const sellers = new Set(lines.map((l) => l.item.seller));

  if (!lines.length) {
    return (
      <div className="card card-pad stack">
        <p className="ct" style={{ margin: 0 }}>Your cart is empty.</p>
        <p className="small" style={{ margin: 0 }}>
          Find something on <Link href="/search">Search</Link> or let <Link href="/ask">Ask Sheetah</Link> match you. Every match comes with a bundle you can add in one tap.
        </p>
      </div>
    );
  }

  return (
    <div className="grid g2" style={{ alignItems: "start", gap: 32 }}>
      <section aria-labelledby="cart-items-h" className="card card-pad">
        <div className="row between">
          <h2 id="cart-items-h" className="ct" style={{ margin: 0 }}>
            {lines.length} item{lines.length === 1 ? "" : "s"}{sellers.size > 1 ? `, from ${sellers.size} sellers, one checkout` : ""}
          </h2>
          {!checkout && (
            <button type="button" className="btn btn-s btn-sm" onClick={() => clearCart()}>Empty cart</button>
          )}
        </div>
        <ul className="ls bundle-lines">
          {lines.map((l) => (
            <li key={l.id} className="bundle-line">
              <Pic hints={[l.item.name, l.item.detail, ...l.item.groups]} className="photo" />
              <div style={{ minWidth: 0 }}>
                <p className="eb" style={{ fontSize: 9.5, margin: 0 }}>
                  {l.item.kind === "experience" ? "Experience" : "Product"} · {l.item.seller}
                </p>
                <p style={{ margin: "2px 0 0", fontWeight: 700 }}>{l.item.name}</p>
                <p className="small" style={{ margin: "2px 0 0" }}>
                  {l.item.detail}
                  {l.bundle ? <> · part of {l.bundle}</> : null}
                </p>
              </div>
              <div className="stack" style={{ gap: 6, alignItems: "end" }}>
                <strong>{money(l.item.price * l.qty)}</strong>
                {checkout ? (
                  <span className="small">Qty {l.qty}</span>
                ) : (
                  <div className="row" style={{ gap: 6 }}>
                    <label className="sr-only" htmlFor={`qty-${l.id}`}>
                      {l.item.kind === "experience" ? "Spots" : "Quantity"} for {l.item.name}
                    </label>
                    <select
                      id={`qty-${l.id}`}
                      className="input"
                      style={{ width: 64, minHeight: 36, padding: "0 8px" }}
                      value={l.qty}
                      onChange={(e) => setQty(l.id, Number(e.target.value))}
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                    <button type="button" className="btn btn-s btn-sm" onClick={() => removeFromCart(l.id)} aria-label={`Remove ${l.item.name}`}>
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <aside aria-labelledby="sum-h" className="stack" style={{ gap: 16 }}>
        <div className="card card-pad stack" style={{ gap: 12 }}>
          <h2 id="sum-h" className="ct" style={{ margin: 0 }}>Summary</h2>
          <div className="row between"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
          <div className="row between"><span>Booking fee</span><span><Tbd k="bookingFee">amount</Tbd></span></div>
          <div className="row between small"><span>Tax and shipping</span><span>shown at payment</span></div>
          {!checkout && (
            <>
              <Link href="/checkout" className="btn btn-p">Continue to checkout</Link>
              <p className="small" style={{ margin: 0 }}>No account needed. You can check out as a guest.</p>
            </>
          )}
          <p className="small" style={{ margin: 0 }}>Sample items and prices. Your cart is kept only in this browser.</p>
        </div>
        {!signedIn && !checkout && <JoinPrompt reason="cart" />}
      </aside>
    </div>
  );
}
