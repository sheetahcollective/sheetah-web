"use client";

import Link from "next/link";
import { cartCount, useCart } from "@/lib/cart";

export function CartLink() {
  const n = cartCount(useCart());
  return (
    <Link href="/cart" className="nl cart-link" aria-label={n ? `Cart, ${n} item${n === 1 ? "" : "s"}` : "Cart, empty"}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
      <span>Cart</span>
      {n > 0 && <span className="cart-count" aria-hidden="true">{n}</span>}
    </Link>
  );
}
