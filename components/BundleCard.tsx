"use client";

import { Pic } from "@/components/Pic";
import { useState } from "react";
import Link from "next/link";
import { addToCart, useCart } from "@/lib/cart";
import { KIND_LABEL, isBuyable, money, type Bundle, type CatalogItem } from "@/lib/sample/catalog";
import { CrystalRating } from "./CrystalRating";
import { JoinPrompt } from "./JoinPrompt";

function Line({ item, inCart }: { item: CatalogItem; inCart: boolean }) {
  return (
    <li className="bundle-line">
      <Pic hints={[item.name, item.detail, ...item.groups]} className="photo" />
      <div style={{ minWidth: 0 }}>
        <p className="eb" style={{ fontSize: 9.5, margin: 0 }}>
          {KIND_LABEL[item.kind]} · {item.seller}
        </p>
        <p style={{ margin: "2px 0 0", fontWeight: 700 }}>{item.name}</p>
        <p className="small" style={{ margin: "2px 0 4px" }}>{item.detail}</p>
        <CrystalRating value={item.rating} count={item.ratingCount} />
      </div>
      {!isBuyable(item) ? (
        <div className="stack" style={{ gap: 6, alignItems: "end" }}>
          <strong>Free</strong>
          <span className="small" style={{ textAlign: "right" }}>Listen link at launch</span>
        </div>
      ) : (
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
      )}
    </li>
  );
}

/**
 * "Take it home" (Dec 18, Mary's call): one related experience, 1 to 3
 * related products, and where there is one, a book and a free playlist.
 * Each buyable thing is addable on its own, plus "Add all as a bundle".
 * Shown with every match (decided Dec 16).
 */
export function BundleCard({
  bundle,
  title = "Take it home",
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
  const shown = [bundle.experience, ...bundle.products, bundle.book, bundle.playlist].filter((i): i is CatalogItem => Boolean(i));
  const items = shown.filter(isBuyable);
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
        {shown.map((i) => (
          <Line key={i.id} item={i} inCart={inCart(i.id)} />
        ))}
      </ul>
      <div className="row between" style={{ marginTop: 16 }}>
        <p className="small" style={{ margin: 0 }}>
          {items.length} to buy · {money(total)} together{shown.length > items.length ? " · playlist free" : ""}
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
