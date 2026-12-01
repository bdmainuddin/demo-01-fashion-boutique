import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, findProduct } from "@/lib/products";
import { ProductDetail } from "@/components/product-detail";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = findProduct(slug);
  return { title: p ? `${p.name} — তাঁতের ছোঁয়া` : "Product", description: p?.short, robots: { index: false, follow: false } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = findProduct(slug);
  if (!p) notFound();
  return <ProductDetail p={p} related={products.filter((x) => x.slug !== slug)} />;
}
