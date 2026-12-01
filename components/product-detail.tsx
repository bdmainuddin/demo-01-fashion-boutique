"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { money, type Product } from "@/lib/products";

export function ProductDetail({ p, related }: { p: Product; related: Product[] }) {
  const cart = useCart();
  const [color, setColor] = useState(p.colors[0]);
  const [size, setSize] = useState(p.sizes[0]);
  const [qty, setQty] = useState(1);

  return (
    <>
      <div className="page-head">
        <div className="shell">
          <p className="eyebrow"><Link href="/shop">Collection</Link> / {p.nameBn}</p>
          <h1>{p.name}</h1>
        </div>
      </div>

      <div className="shell pdp">
        <div className="pdp-gallery">
          {p.gallery.map((g, i) => (
            <Image key={g} className={i === 0 ? "main" : ""} src={g} alt={`${p.name} view ${i + 1}`} width={900} height={1100} sizes="(max-width:900px) 100vw, 52vw" priority={i === 0} />
          ))}
        </div>
        <div className="pdp-info">
          <p className="eyebrow">Tanter Chhoya · {p.category}</p>
          <h1>{p.nameBn}</h1>
          <p className="muted" style={{ lineHeight: 1.8 }}>{p.short}</p>
          <p className="pdp-price">{money(p.price)} {p.oldPrice && <s className="muted" style={{ fontSize: 15 }}>{money(p.oldPrice)}</s>}</p>

          <label>Colour · {color}</label>
          <div className="opt-row">
            {p.colors.map((c) => (
              <button key={c} className={`opt ${color === c ? "on" : ""}`} onClick={() => setColor(c)}>{c}</button>
            ))}
          </div>

          <label>Size · {size}</label>
          <div className="opt-row">
            {p.sizes.map((s) => (
              <button key={s} className={`opt ${size === s ? "on" : ""}`} onClick={() => setSize(s)}>{s}</button>
            ))}
          </div>

          <label>Quantity</label>
          <div className="qty">
            <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">−</button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)} aria-label="Increase">+</button>
          </div>

          <button className="btn btn-solid" style={{ width: "100%", marginTop: 24 }} onClick={() => cart.add({ slug: p.slug, color, size, qty })}>
            Add to bag · {money(p.price * qty)}
          </button>
          <p className="muted" style={{ fontSize: 12, marginTop: 12 }}>ক্যাশ অন ডেলিভারি · ৭ দিনের রিটার্ন · সারা বাংলাদেশে ২–৩ দিনে পৌঁছায়।</p>

          <div style={{ marginTop: 34 }}>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>The story</h3>
            <p className="muted" style={{ lineHeight: 1.9 }}>{p.story}</p>
          </div>
          <div style={{ marginTop: 22 }}>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>Care</h3>
            {p.care.map((c) => <div className="detail-row" key={c}><span style={{ color: "var(--gold)" }}>✦</span><span>{c}</span></div>)}
          </div>
        </div>
      </div>

      <section className="section" style={{ background: "var(--sand)" }}>
        <div className="shell">
          <div className="section-head"><div><p className="eyebrow">You may also like</p><h2>More from the atelier.</h2></div></div>
          <div className="grid-3">
            {related.slice(0, 3).map((r) => (
              <Link href={`/product/${r.slug}`} key={r.slug} className="product-card">
                <div className="frame"><Image src={r.image} alt={r.name} fill sizes="(max-width:700px) 100vw, 33vw" /></div>
                <h3>{r.name}</h3><p className="price">{money(r.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
