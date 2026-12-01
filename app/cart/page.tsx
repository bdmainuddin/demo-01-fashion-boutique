"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { findProduct, money } from "@/lib/products";

export default function CartPage() {
  const cart = useCart();
  const delivery = cart.total >= 3000 || cart.total === 0 ? 0 : 120;

  return (
    <>
      <div className="page-head"><div className="shell"><p className="eyebrow">Your selection</p><h1>Shopping bag.</h1></div></div>
      <section className="section shell">
        {cart.lines.length === 0 ? (
          <div style={{ textAlign: "center", padding: 70 }}>
            <h2 style={{ fontSize: 32 }}>আপনার ব্যাগ খালি।</h2>
            <p className="muted" style={{ margin: "14px 0 26px" }}>কিছু সুন্দর বেছে নিন — প্রতিটি পিস হাতে তৈরি।</p>
            <Link href="/shop" className="btn btn-solid">Browse collection</Link>
          </div>
        ) : (
          <div className="grid-2" style={{ gridTemplateColumns: "1.5fr .8fr" }}>
            <div>
              {cart.lines.map((l, i) => {
                const p = findProduct(l.slug);
                if (!p) return null;
                return (
                  <div className="cart-row" key={i}>
                    <Image src={p.image} alt={p.name} width={110} height={132} />
                    <div>
                      <Link href={`/product/${p.slug}`} className="serif" style={{ fontSize: 20 }}>{p.name}</Link>
                      <p className="muted" style={{ fontSize: 12 }}>{l.color} · {l.size}</p>
                      <div className="qty" style={{ marginTop: 10 }}>
                        <button onClick={() => cart.setQty(i, l.qty - 1)} aria-label="Decrease">−</button><span>{l.qty}</span><button onClick={() => cart.setQty(i, l.qty + 1)} aria-label="Increase">+</button>
                      </div>
                    </div>
                    <strong>{money(p.price * l.qty)}</strong>
                    <button className="icon-btn" onClick={() => cart.remove(i)}>Remove</button>
                  </div>
                );
              })}
              <Link href="/shop" className="btn btn-ghost" style={{ marginTop: 24 }}>Continue shopping</Link>
            </div>
            <aside className="summary">
              <p className="eyebrow">Order summary</p>
              <div className="line"><span>Subtotal</span><strong>{money(cart.total)}</strong></div>
              <div className="line muted"><span>Delivery</span><span>{delivery === 0 ? "Free" : money(delivery)}</span></div>
              <div className="line total"><span>Total</span><strong>{money(cart.total + delivery)}</strong></div>
              <p className="muted" style={{ fontSize: 12, lineHeight: 1.7, marginTop: 14 }}>{cart.total >= 3000 ? "আপনি ফ্রি ডেলিভারি পেয়েছেন।" : `${money(3000 - cart.total)} যোগ করলে ডেলিভারি ফ্রি হবে।`}</p>
              <Link href="/checkout" className="btn btn-solid" style={{ width: "100%", marginTop: 20 }}>Proceed to checkout</Link>
            </aside>
          </div>
        )}
      </section>
    </>
  );
}
