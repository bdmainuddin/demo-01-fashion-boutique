"use client";

import { createContext, useContext, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { findProduct, money } from "./products";

type Line = { slug: string; color: string; size: string; qty: number };

type Ctx = {
  lines: Line[];
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (line: Line) => void;
  remove: (i: number) => void;
  setQty: (i: number, q: number) => void;
  count: number;
  total: number;
  clear: () => void;
};

const CartContext = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);

  const value = useMemo<Ctx>(() => {
    const add = (line: Line) => {
      setLines((prev) => {
        const i = prev.findIndex((l) => l.slug === line.slug && l.color === line.color && l.size === line.size);
        if (i >= 0) {
          const next = [...prev];
          next[i] = { ...next[i], qty: next[i].qty + line.qty };
          return next;
        }
        return [...prev, line];
      });
      setOpen(true);
    };
    return {
      lines, open, setOpen, add,
      remove: (i) => setLines((p) => p.filter((_, n) => n !== i)),
      setQty: (i, q) => setLines((p) => p.map((l, n) => (n === i ? { ...l, qty: Math.max(1, q) } : l))),
      clear: () => setLines([]),
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + (findProduct(l.slug)?.price ?? 0) * l.qty, 0),
    };
  }, [lines, open]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}

function CartDrawer() {
  const cart = useCart();
  if (!cart.open) return null;
  return (
    <>
      <div className="drawer-backdrop" onClick={() => cart.setOpen(false)} />
      <aside className="drawer" aria-label="Shopping bag">
        <button className="x" onClick={() => cart.setOpen(false)} aria-label="Close"><X size={20} /></button>
        <p className="eyebrow">Your selection</p>
        <h2>Shopping bag</h2>
        {cart.lines.length === 0 ? (
          <p className="muted" style={{ marginTop: 30 }}>এখনো কিছু যোগ করা হয়নি।</p>
        ) : (
          <>
            <div style={{ marginTop: 20 }}>
              {cart.lines.map((l, i) => {
                const p = findProduct(l.slug);
                if (!p) return null;
                return (
                  <div className="drawer-item" key={i}>
                    <Image src={p.image} alt={p.name} width={66} height={80} />
                    <div style={{ flex: 1 }}>
                      <strong style={{ fontSize: 13 }}>{p.name}</strong>
                      <p className="muted" style={{ fontSize: 11 }}>{l.color} · {l.size} · {l.qty}টি</p>
                      <p style={{ fontSize: 13, color: "var(--oxblood)" }}>{money(p.price * l.qty)}</p>
                    </div>
                    <button className="icon-btn" onClick={() => cart.remove(i)}>Remove</button>
                  </div>
                );
              })}
            </div>
            <div className="summary" style={{ marginTop: 20 }}>
              <div className="line"><span>Subtotal</span><strong>{money(cart.total)}</strong></div>
              <div className="line muted"><span>Delivery</span><span>Checkout-এ হিসাব হবে</span></div>
            </div>
            <Link href="/cart" onClick={() => cart.setOpen(false)} className="btn btn-solid" style={{ width: "100%", marginTop: 18 }}>View bag</Link>
            <Link href="/checkout" onClick={() => cart.setOpen(false)} className="btn btn-ghost" style={{ width: "100%", marginTop: 8 }}>Checkout</Link>
          </>
        )}
      </aside>
    </>
  );
}
