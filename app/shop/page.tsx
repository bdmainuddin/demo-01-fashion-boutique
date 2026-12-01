"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { products, CATEGORIES } from "@/lib/products";
import { ProductCard } from "@/components/product-card";

export default function ShopPage() {
  const [cat, setCat] = useState<string>("all");
  const [sort, setSort] = useState("featured");

  const list = useMemo(() => {
    let l = cat === "all" ? products : products.filter((p) => p.category === cat);
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [cat, sort]);

  return (
    <>
      <div className="page-head">
        <div className="shell">
          <p className="eyebrow">The collection · {String(list.length).padStart(2, "0")} pieces</p>
          <h1>Everything we made, in one place.</h1>
          <p className="muted" style={{ marginTop: 14, maxWidth: 620, lineHeight: 1.8 }}>
            সারি, থ্রি-পিস, কুর্টি আর ছোট উপহার — সবকিছু হাতে বানানো, সীমিত সংখ্যায়। ফিল্টার করে আপনার পছন্দেরটি খুঁজে নিন।
          </p>
        </div>
      </div>
      <section className="section shell">
        <div className="filter-bar">
          {CATEGORIES.map((c) => (
            <button key={c.key} className={`chip ${cat === c.key ? "on" : ""}`} onClick={() => setCat(c.key)}>{c.label}</button>
          ))}
          <select className="field" style={{ width: "auto", marginLeft: "auto", marginBottom: 0 }} value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
        <div className="grid-3">
          {list.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
        {list.length === 0 && <p className="muted">এই ক্যাটাগরিতে এখনো কিছু নেই।</p>}
        <div style={{ textAlign: "center", marginTop: 50 }}>
          <Link href="/contact" className="btn btn-ghost">নির্দিষ্ট কিছু খুঁজছেন? আমাদের বলুন</Link>
        </div>
      </section>
    </>
  );
}
