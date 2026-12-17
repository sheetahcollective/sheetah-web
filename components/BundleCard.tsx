"use client";

import { useState } from "react";
import Link from "next/link";
import { addToCart, useCart } from "@/lib/cart";
import { money, type Bundle, type CatalogItem } from "@/lib/sample/catalog";
import { CrystalRating } from "./CrystalRating";
import { JoinPrompt } from "./JoinPrompt";

function Line({ item, inCart }: { item: CatalogItem; inCart: boolean }) {
  return (
    <li className="bundle-line">
      <div className={`photo tint-${item.kind === "experience" ? 1 : 3}`} aria-hidden="true">
        {item.kind === "experience" ? "Event" : "Item"}
      </div>
      <div style={{ minWidth: 0 }}>
        <p className="eb" style={{ fontSize: 9.5, margin: 0 }}>
          {item.kind === "experience" ? "Experience" : "Product"} · {item.seller}
        </p>
        <p style={{ margin: "2px 0 0", fontWeight: 700 }}>{item.name}</p>
        <p className="small" style={{ margin: "2px 0 4px" }}>{item.detail}</p>
        <CrystalRating value={item.rating} count={item.ratingCount} />
      </div>
      <div className="stack" style={{ gap: 6, alignItems: "end" }}>
        <strong>{money(item.price)}</strong>
        <button
          type="button"
          className="btn btn-sm btn-s"
          onClick={() => addToCart([item.id])}
          disabled={inCart}
          aria-label={inCart ? `${item.name} is in your cart` : `Add ${item.name} to cart`}
        >
          {inCart ? "In cart" : "Add"}
        </button>
      </div>
    </li>
  );
}

/**
 * One related experience plus 1 to 3 related products, each addable on its
 * own, plus "Add all as a bundle". Shown with every match (decided Dec 16).
 */
export function BundleCard({
  bundle,
  title = "Make it a ritual",
  intro,
  signedIn = false,
  bundleName,
}: {
  bundle: Bundle;
  title?: string;
  intro?: string;
  signedIn?: boolean;
  bundleName?: string;
}) {
  const lines = useCart();
  const [added, setAdded] = useState(false);
  const items = [bundle.experience, ...bundle.products].filter((i): i is CatalogItem => Boolean(i));
  const inCart = (id: string) => lines.some((l) => l.id === id);
  const allIn = items.every((i) => inCart(i.id));
  const total = items.reduce((n, i) => n + i.price, 0);
  const name = bundleName ?? `${(bundle.experience ?? bundle.products[0]).name} bundle`;

  return (
    <section className="card card-pad bundle" aria-label={title} style={{ color: "var(--ink)" }}>
      <div className="row between">
        <h3 className="ct" style={{ margin: 0 }}>{title}</h3>
        <span className="badge badge-sample">Sample</span>
      </div>
      {intro && <p className="small" style={{ margin: "6px 0 0" }}>{intro}</p>}
      <ul className="ls bundle-lines">
        {items.map((i) => (
          <Line key={i.id} item={i} inCart={inCart(i.id)} />
        ))}
      </ul>
      <div className="row between" style={{ marginTop: 16 }}>
        <p className="small" style={{ margin: 0 }}>
          {items.length} items · {money(total)} together
        </p>
        <div className="row" style={{ gap: 8 }}>
          {allIn ? (
            <Link href="/cart" className="btn btn-s btn-sm">View cart</Link>
          ) : (
            <button
              type="button"
              className="btn btn-p btn-sm"
              onClick={() => {
                addToCart(items.map((i) => i.id), name);
                setAdded(true);
              }}
            >
              Add all as a bundle
            </button>
          )}
        </div>
      </div>
      {(added || items.some((i) => inCart(i.id))) && !signedIn && (
        <div style={{ marginTop: 16 }}>
          <JoinPrompt reason="cart" />
        </div>
      )}
    </section>
  );
}
