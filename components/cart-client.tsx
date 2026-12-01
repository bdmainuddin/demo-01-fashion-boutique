"use client";

import { useCart } from "@/lib/cart";

export function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button className="icon-btn" onClick={() => setOpen(true)} aria-label="Open shopping bag">
      Bag <span className="count">{count}</span>
    </button>
  );
}
