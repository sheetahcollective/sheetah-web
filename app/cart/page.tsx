import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = { title: "Your cart", robots: { index: false, follow: false } };

export default function CartPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap section-tight">
        <h1 className="h2" style={{ marginBottom: 32 }}>Your cart.</h1>
        <CartView />
      </main>
      <SiteFooter />
    </>
  );
}
