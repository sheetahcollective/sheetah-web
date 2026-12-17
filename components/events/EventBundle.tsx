"use client";

import { Pic } from "@/components/Pic";
import Link from "next/link";
import { addToCart, useCart } from "@/lib/cart";
import { money, type CatalogItem } from "@/lib/sample/catalog";
import { CrystalRating } from "@/components/CrystalRating";
import { JoinPrompt } from "@/components/JoinPrompt";

/**
 * The bundle on an event page (decided Dec 16: every match shows one
 * experience plus 1 to 3 related products). The event is the experience;
 * tickets stay on the organizer's own page, so only the products go in the
 * cart. Products are sample items until shops are live.
 */
export function EventBundle({ eventTitle, eventKeyword, ticketHref, ticketRel, products }: { eventTitle: string; eventKeyword?: string; ticketHref: string; ticketRel: string; products: CatalogItem[] }) {
  const lines = useCart();
  const inCart = (id: string) => lines.some((l) => l.id === id);
  const allIn = products.every((p) => inCart(p.id));
  const total = products.reduce((n, p) => n + p.price, 0);

  return (
    <section className="card card-pad bundle" aria-label="Make it a ritual" style={{ color: "var(--ink)" }}>
      <div className="row between">
        <h2 className="ct" style={{ margin: 0 }}>Make it a ritual</h2>
        <span className="badge badge-sample">Sample products</span>
      </div>
      <p className="small" style={{ margin: "6px 0 0" }}>Grab your spot with the organizer, then a few goodies to take the good vibes home.</p>
      <ul className="ls bundle-lines">
        <li className="bundle-line">
          <Pic hints={[eventKeyword, eventTitle]} className="photo" />
          <div style={{ minWidth: 0 }}>
            <p className="eb" style={{ fontSize: 9.5, margin: 0 }}>Experience</p>
            <p style={{ margin: "2px 0 0", fontWeight: 700 }}>{eventTitle}</p>
            <p className="small" style={{ margin: "2px 0 0" }}>Tickets and details on the organizer&apos;s page</p>
          </div>
          <a className="btn btn-sm btn-s" href={ticketHref} rel={ticketRel} target="_blank">
            Go to event
          </a>
        </li>
        {products.map((p) => (
          <li key={p.id} className="bundle-line">
            <Pic hints={[p.name, p.detail, ...p.groups]} className="photo" />
            <div style={{ minWidth: 0 }}>
              <p className="eb" style={{ fontSize: 9.5, margin: 0 }}>Product · {p.seller}</p>
              <p style={{ margin: "2px 0 0", fontWeight: 700 }}>{p.name}</p>
              <p className="small" style={{ margin: "2px 0 4px" }}>{p.detail}</p>
              <CrystalRating value={p.rating} count={p.ratingCount} />
            </div>
            <div className="stack" style={{ gap: 6, alignItems: "end" }}>
              <strong>{money(p.price)}</strong>
              <button type="button" className="btn btn-sm btn-s" onClick={() => addToCart([p.id])} disabled={inCart(p.id)} aria-label={inCart(p.id) ? `${p.name} is in your cart` : `Add ${p.name} to cart`}>
                {inCart(p.id) ? "In cart" : "Add"}
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="row between" style={{ marginTop: 16 }}>
        <p className="small" style={{ margin: 0 }}>{products.length} products · {money(total)} together</p>
        {allIn ? (
          <Link href="/cart" className="btn btn-s btn-sm">View cart</Link>
        ) : (
          <button type="button" className="btn btn-p btn-sm" onClick={() => addToCart(products.map((p) => p.id), `For ${eventTitle}`)}>
            Add all as a bundle
          </button>
        )}
      </div>
      {products.some((p) => inCart(p.id)) && (
        <div style={{ marginTop: 16 }}>
          <JoinPrompt reason="cart" />
        </div>
      )}
    </section>
  );
}
