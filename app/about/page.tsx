import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <div className="page-head"><div className="shell"><p className="eyebrow">Our story</p><h1>A workshop, not a warehouse.</h1></div></div>
      <section className="section shell">
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div>
            <p className="eyebrow">Since 2019 · Dhaka</p>
            <h2 style={{ fontSize: "clamp(30px,3.6vw,48px)", margin: "14px 0 20px" }}>তাঁতের ছোঁয়া এখান থেকে শুরু।</h2>
            <p className="muted" style={{ lineHeight: 1.95 }}>
              ২০১৯ সালের এক বর্ষাকালে ঢাকার পুরনো একটি বাড়িতে তিনজন কারিগর বসে ছিলেন একটা তাঁত নিয়ে। তাদের হাতে বানানো প্রথম ওড়নাটি আমরা একটি ছোট স্টলে রেখেছিলাম — সেটি দিনে বিক্রি হয়ে গিয়েছিল। সেই থেকেই যাত্রা।
            </p>
            <p className="muted" style={{ lineHeight: 1.95, marginTop: 16 }}>
              আজ আমরা ১৪জন কারিগরের সাথে কাজ করি, কিন্তু একই নীতি — কম সংখ্যা, বেশি যত্ন। প্রতিটি কাপড় কাটার আগে সুতোর গুণমান যাচাই করি; সিলাইয়ের পরে আবার হাতে দেখি। যেটি আমাদের মানে পূরণ না করে, সেটি কখনো বিক্রি করা হয় না।
            </p>
          </div>
          <div className="hero-figure" style={{ minHeight: 520 }}><Image src="/images/editorial-2.webp" alt="Fabric detail at the workshop" fill sizes="(max-width:900px) 100vw, 50vw" /></div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--sand)" }}>
        <div className="shell">
          <div className="section-head"><div><p className="eyebrow">How we work</p><h2>Four steps. No shortcuts.</h2></div></div>
          <div className="grid-3">
            {[
              { n: "01", t: "Source", d: "স্থানীয় কারিগর ও ছোট মিল থেকে প্রাকৃতিক তন্তু সংগ্রহ।" },
              { n: "02", t: "Weave", d: "হাতে তাঁত বা ছোট লুমে ধীরে ধীরে কাপড় তৈরি।" },
              { n: "03", t: "Finish", d: "সীমান্ত, এমব্রয়ডারি ও শেষ সিলাই — সব হাতে।" },
              { n: "04", t: "Pack", d: "পুনরায় ব্যবহারযোগ্য বক্সে প্যাক করে আপনার হাতে তুলে দিই।" },
            ].map((s) => (
              <div key={s.n} className="card" style={{ border: "1px solid var(--line)", padding: 28 }}>
                <p className="serif" style={{ fontSize: 44, color: "var(--gold)" }}>{s.n}</p>
                <h3 style={{ fontSize: 24, margin: "10px 0" }}>{s.t}</h3>
                <p className="muted" style={{ lineHeight: 1.8, fontSize: 14 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="quote-band">
        <div className="shell">
          <blockquote>“ভালো কাপড়ের কোনো শেষ নেই — সেটি বয়সের সাথে আরও নরম হয়।”</blockquote>
          <cite>— রাবeya বেগম, Master Weaver</cite>
        </div>
      </section>

      <section className="section shell narrow" style={{ textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(30px,3.2vw,44px)" }}>দেখতে চান কীভাবে তৈরি করি?</h2>
        <p className="muted" style={{ marginTop: 12 }}>workshop-এ আসুন বা WhatsApp-ে ছবি চেয়ে নিন — আমরা খুশি দেখাব।</p>
        <Link href="/contact" className="btn btn-solid" style={{ marginTop: 24 }}>Get in touch</Link>
      </section>
    </>
  );
}
