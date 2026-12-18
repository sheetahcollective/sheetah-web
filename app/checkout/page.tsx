import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartView } from "@/components/cart/CartView";
import { GuestCheckout } from "@/components/cart/GuestCheckout";

export const metadata: Metadata = { title: "Checkout", robots: { index: false, follow: false } };

// Payments switch on after the company and tax ID are set up and Stripe is
// connected. Until then this page stops before any payment step.
export default function CheckoutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap section-tight">
        <p className="small"><Link href="/cart">← Back to your cart</Link></p>
        <h1 className="h2" style={{ marginBottom: 24 }}>Checkout.</h1>
        <div className="card card-pad stack" role="note" style={{ background: "#FFF8DC", borderColor: "#E8D48A", marginBottom: 32, gap: 8 }}>
          <strong>Payments aren&apos;t switched on yet.</strong>
          <p className="small" style={{ margin: 0 }}>
            This is where you&apos;ll pay for everything in one go, experiences and products from different sellers together. It connects to the
            payment company once Sheetah&apos;s business setup is done. Nothing is charged and no card details are asked for here.
          </p>
        </div>
        <GuestCheckout />
        <CartView checkout />
      </main>
      <SiteFooter />
    </>
  );
}
