"use client";

import { useState } from "react";
import Link from "next/link";
import { z } from "zod";
import { useCart } from "@/lib/cart";
import { money, findProduct } from "@/lib/products";

const schema = z.object({
  name: z.string().min(2, "নাম দিন"),
  phone: z.string().regex(/^01[3-9]\d{8}$/, "সঠিক ১১ ডিজিটের মোবাইল নম্বর"),
  address: z.string().min(8, "সম্পূর্ণ ঠিকানা লিখুন"),
  district: z.string().min(2, "জেলা লিখুন"),
  note: z.string().max(300).optional(),
});

export default function CheckoutPage() {
  const cart = useCart();
  const [pay, setPay] = useState("cod");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<string | null>(null);
  const delivery = cart.total >= 3000 || cart.total === 0 ? 0 : 120;

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({ name: fd.get("name"), phone: fd.get("phone"), address: fd.get("address"), district: fd.get("district"), note: fd.get("note") ?? "" });
    if (!parsed.success) {
      const m: Record<string, string> = {};
      for (const i of parsed.error.issues) m[String(i.path[0])] = i.message;
      setErrors(m);
      return;
    }
    setErrors({});
    setDone("TC-" + Math.random().toString(36).slice(2, 8).toUpperCase());
    cart.clear();
  }

  if (done) {
    return (
      <section className="section shell narrow" style={{ textAlign: "center", paddingTop: 110 }}>
        <p className="eyebrow">Order confirmed</p>
        <h1 style={{ fontSize: 46, margin: "14px 0" }}>ধন্যবাদ, {`Order ${done}`}।</h1>
        <p className="muted" style={{ lineHeight: 1.9 }}>আপনার অর্ডারটি গ্রহণ করা হয়েছে। ১ কর্মদিবসের মধ্যে আমরা ফোন করে ডেলিভারি নিশ্চিত করব। এটি একটি ডেমো চেকআউট — কোনো প্রকৃত পেমেন্ট নেওয়া হয়নি।</p>
        <Link href="/shop" className="btn btn-solid" style={{ marginTop: 26 }}>Back to collection</Link>
      </section>
    );
  }

  return (
    <>
      <div className="page-head"><div className="shell"><p className="eyebrow">Almost there</p><h1>Checkout.</h1></div></div>
      <section className="section shell">
        <form onSubmit={submit} className="grid-2" style={{ gridTemplateColumns: "1.3fr .8fr", alignItems: "start" }}>
          <div>
            <h2 style={{ fontSize: 30, marginBottom: 20 }}>Delivery details</h2>
            <label>Full name</label><input className="field" name="name" placeholder="আপনার পুরো নাম" />
            {errors.name && <p style={{ color: "var(--oxblood)", fontSize: 12, marginTop: -8 }}>{errors.name}</p>}
            <label>Mobile</label><input className="field" name="phone" placeholder="01XXXXXXXXX" inputMode="numeric" />
            {errors.phone && <p style={{ color: "var(--oxblood)", fontSize: 12, marginTop: -8 }}>{errors.phone}</p>}
            <label>Address</label><textarea className="field" name="address" rows={3} placeholder="বাড়ি, রাস্তা, এলাকা" />
            {errors.address && <p style={{ color: "var(--oxblood)", fontSize: 12, marginTop: -8 }}>{errors.address}</p>}
            <label>District</label><input className="field" name="district" placeholder="যেমন: ঢাকা, সিলেট" />
            {errors.district && <p style={{ color: "var(--oxblood)", fontSize: 12, marginTop: -8 }}>{errors.district}</p>}
            <label>Note (optional)</label><textarea className="field" name="note" rows={2} placeholder="কোনো বিশেষ নির্দেশনা" />

            <h2 style={{ fontSize: 30, margin: "34px 0 16px" }}>Payment method</h2>
            {[
              { id: "cod", t: "Cash on Delivery", d: "ডেলিভারির সময় নগদ পরিশোধ" },
              { id: "bkash", t: "bKash / Nagad", d: "ডেমো UI — প্রকৃত পেমেন্ট নেওয়া হয় না" },
            ].map((o) => (
              <label key={o.id} style={{ border: "1px solid var(--line)", padding: 16, marginBottom: 10, display: "flex", gap: 12, alignItems: "start", textTransform: "none", letterSpacing: 0, fontSize: 14 }}>
                <input type="radio" name="pay" value={o.id} checked={pay === o.id} onChange={() => setPay(o.id)} />
                <span><strong>{o.t}</strong><br /><span className="muted" style={{ fontSize: 12 }}>{o.d}</span></span>
              </label>
            ))}
          </div>

          <aside className="summary">
            <p className="eyebrow">Your order</p>
            {cart.lines.map((l, i) => {
              const p = findProduct(l.slug);
              return <div className="line" key={i}><span>{p?.name ?? "Item"} × {l.qty}</span><span>{money((p?.price ?? 0) * l.qty)}</span></div>;
            })}
            <div className="line"><span>Subtotal</span><strong>{money(cart.total)}</strong></div>
            <div className="line muted"><span>Delivery</span><span>{delivery === 0 ? "Free" : money(delivery)}</span></div>
            <div className="line total"><span>Total</span><strong>{money(cart.total + delivery)}</strong></div>
            <button type="submit" className="btn btn-solid" style={{ width: "100%", marginTop: 20 }} disabled={cart.lines.length === 0}>Place order</button>
            <p className="muted" style={{ fontSize: 11, marginTop: 12, lineHeight: 1.7 }}>অর্ডার দিয়ে আপনি আমাদের রিটার্ন নীতিতে সম্মত হচ্ছেন। এটি একটি লাইভ ডেমো; কোনো অর্থ গ্রহণ করা হবে না।</p>
          </aside>
        </form>
      </section>
    </>
  );
}
