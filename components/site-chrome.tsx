import Link from "next/link";
import Image from "next/image";
import { CartButton } from "./cart-client";
import { DemoBar } from "./demo-bar";

export function Header() {
  return (
    <>
      <div className="masthead">
        <div className="shell">
          <span>ঢাকা · সারা বাংলাদেশে ডেলিভারি</span>
          <span>ক্যাশ অন ডেলিভারি · ৭ দিনের রিটার্ন</span>
          <span><a href="tel:+8801794441264">+880 1794-441264</a></span>
        </div>
      </div>
      <header className="site-header">
        <div className="shell">
          <Link href="/" className="brand">তাঁতের ছোঁয়া<small>Tanter Chhoya · Dhaka</small></Link>
          <nav className="nav">
            <Link href="/shop">Collection</Link>
            <Link href="/about">Our Story</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Link href="/contact" className="icon-btn" style={{ fontSize: 11 }}>Track Order</Link>
            <CartButton />
          </div>
        </div>
      </header>
      <DemoBar />
    </>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="shell cols">
        <div>
          <p className="brand" style={{ fontSize: 30 }}>তাঁতের ছোঁয়া</p>
          <p className="muted" style={{ fontSize: 13, lineHeight: 1.8, marginTop: 12 }}>
            হাতে বোনা কাপড়, আধুনিক ড্র্যাপে। আমরা বাংলাদেশের ছোট কারিগরদের কাজকে দৈনন্দিন পোশাকে রূপ দিই — একটি শাড়ি, একটি গল্প।
          </p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link href="/shop">All collection</Link>
          <Link href="/shop?c=saree">Saree</Link>
          <Link href="/shop?c=three-piece">Three-piece</Link>
          <Link href="/shop?c=kurti">Kurti</Link>
          <Link href="/shop?c=gift">Gift box</Link>
        </div>
        <div>
          <h4>Help</h4>
          <Link href="/contact">Contact us</Link>
          <Link href="/about">Our story</Link>
          <Link href="/contact">Delivery & returns</Link>
          <Link href="/contact">Track order</Link>
        </div>
        <div>
          <h4>Visit</h4>
          <p style={{ fontSize: 13, lineHeight: 1.9, opacity: .85 }}>
            ইন্দিরা রোড, গুলশান, ঢাকা<br />সকাল ১০টা — রাত ৮টা<br /><a href="tel:+8801794441264">+880 1794-441264</a><br />hello@tanterchhoya.example
          </p>
        </div>
      </div>
      <div className="shell bottom">
        <span>© {new Date().getFullYear()} Tanter Chhoya. All rights reserved.</span>
        <span>একটি লাইভ ডেমো — Mohammed Mainuddin</span>
      </div>
    </footer>
  );
}

export function HeroFigure({ src, alt, note }: { src: string; alt: string; note: string }) {
  return (
    <div className="hero-figure">
      <Image src={src} alt={alt} fill sizes="(max-width:900px) 100vw, 56vw" priority />
      <span className="hero-note">{note}</span>
    </div>
  );
}
