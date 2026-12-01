import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">The Eid & Wedding Edit · 2026</p>
          <h1>Where thread <em>becomes</em> a story.</h1>
          <p>আমাদের প্রতিটি শাড়ি ও থ্রি-পিস বাংলাদেশের ছোট কারিগরদের হাত থেকে আসে — হাতে বোনা, হাতে finishing, এবং আপনার জন্য বেছে নেওয়া।</p>
          <div className="hero-actions">
            <Link href="/shop" className="btn btn-solid">Explore collection</Link>
            <Link href="/about" className="btn btn-ghost">Our story</Link>
          </div>
          <p className="muted" style={{ fontSize: 11, marginTop: 26, letterSpacing: ".08em" }}>FREE DELIVERY OVER ৳ 3,000 · COD AVAILABLE</p>
        </div>
        <div className="hero-figure">
          <Image src="/images/hero.webp" alt="Luxury saree editorial" fill sizes="(max-width:900px) 100vw, 56vw" priority />
          <span className="hero-note">Handwoven · Dhaka</span>
        </div>
      </section>

      <section className="section shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">Curated pieces</p>
            <h2>Made to be remembered.</h2>
          </div>
          <Link href="/shop" className="btn btn-ghost">View all pieces</Link>
        </div>
        <div className="grid-3">
          {products.slice(0, 3).map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section className="quote-band">
        <div className="shell">
          <blockquote>“আমি শাড়িটা পরে প্রথম যেদিন বেরিয়েছিলাম, তিনজন জিজ্ঞেস করেছিল কোথায় পেয়েছি।”</blockquote>
          <cite>— সাদিয়া আক্তার, গুলশান</cite>
        </div>
      </section>

      <section className="section shell">
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div className="hero-figure" style={{ minHeight: 470 }}>
            <Image src="/images/editorial-1.webp" alt="Artisan weaving fabric" fill sizes="(max-width:900px) 100vw, 50vw" />
          </div>
          <div>
            <p className="eyebrow">The craft</p>
            <h2 style={{ fontSize: "clamp(30px,3.4vw,46px)", margin: "14px 0 20px" }}>Slow hands. Honest cloth.</h2>
            <p className="muted" style={{ lineHeight: 1.9 }}>
              তাঁতের ছোঁয়া শুরু হয়েছিল ঢাকার একটি ছোট workshop থেকে, যেখানে তিনজন কারিগর প্রতিদিন সকালে তাঁত বসান। আজ আমরা সেই একই যত্ন কাপড়ে রেখে যাই — মেশিনে তৈরি দ্রুততা নয়, হাতের কাজের নিখুঁততা।
            </p>
            <p className="muted" style={{ lineHeight: 1.9, marginTop: 14 }}>
              প্রতিটি পিসে ব্যবহার করি প্রাকৃতিক তন্তু, কম রাসায়নিক রং এবং পুনরায় ব্যবহারযোগ্য প্যাকেজিং। ফলাফল — কাপড় যা সময়ের সাথে সুন্দর হয়।
            </p>
            <Link href="/about" className="btn btn-solid" style={{ marginTop: 26 }}>Read our story</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--sand)" }}>
        <div className="shell">
          <div className="section-head">
            <div><p className="eyebrow">Everyday elegance</p><h2>For the days in between.</h2></div>
          </div>
          <div className="grid-3">
            {products.slice(3, 6).map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      <section className="section shell narrow" style={{ textAlign: "center" }}>
        <p className="eyebrow">Private preview</p>
        <h2 style={{ fontSize: "clamp(30px,3.2vw,44px)", margin: "14px 0" }}>নতুন কালেকশন, আগে আপনার জন্য।</h2>
        <p className="muted">মাসে দুইবার নতুন ডিজাইন। WhatsApp করুন, আমরা আপনার পছন্দের রং ও সাইজের খবর আগে দিই।</p>
        <a href="https://wa.me/8801794441264?text=আমি%20নতুন%20কালেকশন%20জানতে%20চাই" className="btn btn-solid" style={{ marginTop: 24 }}>Join the list</a>
      </section>
    </>
  );
}
