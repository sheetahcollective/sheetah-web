"use client";

// A small cart kept in the visitor's own browser (localStorage). Nothing is
// sent anywhere. Checkout stops at a placeholder until payments switch on
// (Stripe, after the company's tax ID).

import { useSyncExternalStore } from "react";

export type CartLine = { id: string; qty: number; bundle?: string };

const KEY = "sheetah-cart";
const EVENT = "sheetah-cart-change";
const EMPTY: CartLine[] = [];
let cache: { raw: string | null; lines: CartLine[] } = { raw: null, lines: EMPTY };

function read(): CartLine[] {
  if (typeof window === "undefined") return EMPTY;
  const raw = window.localStorage.getItem(KEY);
  if (raw === cache.raw) return cache.lines;
  let lines: CartLine[] = EMPTY;
  try {
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) lines = parsed.filter((l) => l && typeof l.id === "string" && l.qty > 0);
  } catch {
    lines = EMPTY;
  }
  cache = { raw, lines };
  return lines;
}

function write(lines: CartLine[]) {
  window.localStorage.setItem(KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useCart(): CartLine[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function addToCart(ids: string[], bundle?: string) {
  const lines = [...read()];
  for (const id of ids) {
    const found = lines.find((l) => l.id === id);
    if (found) {
      const i = lines.indexOf(found);
      lines[i] = { ...found, bundle: found.bundle ?? bundle };
    } else lines.push({ id, qty: 1, bundle });
  }
  write(lines);
}

export function setQty(id: string, qty: number) {
  write(read().map((l) => (l.id === id ? { ...l, qty } : l)).filter((l) => l.qty > 0));
}

export function removeFromCart(id: string) {
  write(read().filter((l) => l.id !== id));
}

export function clearCart() {
  write([]);
}

export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty, 0);
