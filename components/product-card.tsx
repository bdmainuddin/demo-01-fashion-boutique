import Link from "next/link";
import Image from "next/image";
import { money, type Product } from "@/lib/products";

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/product/${p.slug}`} className="product-card">
      <div className="frame">
        <Image src={p.image} alt={p.name} fill sizes="(max-width:700px) 100vw, 33vw" />
        {p.tag && <span className="tag">{p.tag}</span>}
      </div>
      <h3>{p.name}</h3>
      <p className="muted" style={{ fontSize: 13 }}>{p.nameBn}</p>
      <p className="price">{money(p.price)} {p.oldPrice && <s className="muted" style={{ fontSize: 12 }}>{money(p.oldPrice)}</s>}</p>
    </Link>
  );
}
