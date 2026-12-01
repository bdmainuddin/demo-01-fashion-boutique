"use client";

import { useState } from "react";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "নাম দিন"),
  phone: z.string().regex(/^01[3-9]\d{8}$/, "সঠিক মোবাইল নম্বর"),
  subject: z.string().min(3, "বিষয় লিখুন"),
  message: z.string().min(10, "কমপক্ষে ১০ অক্ষর"),
});

export default function ContactPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ok, setOk] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: fd.get("name"), phone: fd.get("phone"), subject: fd.get("subject"), message: fd.get("message"),
    });
    if (!parsed.success) {
      const m: Record<string, string> = {};
      for (const i of parsed.error.issues) m[String(i.path[0])] = i.message;
      setErrors(m);
      return;
    }
    setErrors({});
    setOk(true);
  }

  return (
    <>
      <div className="page-head"><div className="shell"><p className="eyebrow">Say hello</p><h1>We&apos;d love to hear from you.</h1></div></div>
      <section className="section shell">
        <div className="grid-2" style={{ gridTemplateColumns: ".85fr 1.15fr" }}>
          <div>
            <h2 style={{ fontSize: 30 }}>Visit or call</h2>
            <div className="detail-row"><span>Showroom</span><span>ইন্দিরা রোড, গুলশান, ঢাকা ১২১২</span></div>
            <div className="detail-row"><span>Hours</span><span>শনি–বৃহস্পতি · ১০টা–৮টা</span></div>
            <div className="detail-row"><span>Phone</span><span><a href="tel:+8801794441264">+880 1794-441264</a></span></div>
            <div className="detail-row"><span>WhatsApp</span><span><a href="https://wa.me/8801794441264" target="_blank" rel="noreferrer">Message us</a></span></div>
            <div className="detail-row"><span>Email</span><span>hello@tanterchhoya.example</span></div>
            <p className="muted" style={{ lineHeight: 1.9, marginTop: 22 }}>
              অর্ডার ট্র্যাকিং, সাইজ স্বপদার্থক বা কাস্টম ডিজাইন — যেকোনো প্রশ্নে আমাদের মেসেজ করুন। আমরা সাধারণত ১ কর্মদিবসের মধ্যে উত্তর দিই।
            </p>
          </div>
          {ok ? (
            <div className="summary" style={{ padding: 44, textAlign: "center" }}>
              <h2 style={{ fontSize: 32 }}>ধন্যবাদ!</h2>
              <p className="muted" style={{ marginTop: 12 }}>আপনার বার্তা গ্রহণ করা হয়েছে। এটি একটি ডেমো ফর্ম — কোনো বার্তা প্রকৃতভাবে পাঠানো হয়নি।</p>
            </div>
          ) : (
            <form onSubmit={submit} className="summary" style={{ border: "1px solid var(--line)" }}>
              <h2 style={{ fontSize: 30, marginBottom: 20 }}>Send a message</h2>
              <label>Name</label><input className="field" name="name" placeholder="আপনার নাম" />
              {errors.name && <p className="err">{errors.name}</p>}
              <label>Mobile</label><input className="field" name="phone" placeholder="01XXXXXXXXX" inputMode="numeric" />
              {errors.phone && <p className="err">{errors.phone}</p>}
              <label>Subject</label><input className="field" name="subject" placeholder="যেমন: অর্ডার ট্র্যাকিং" />
              {errors.subject && <p className="err">{errors.subject}</p>}
              <label>Message</label><textarea className="field" name="message" rows={5} placeholder="আপনার বার্তা লিখুন…" />
              {errors.message && <p className="err">{errors.message}</p>}
              <button type="submit" className="btn btn-solid" style={{ width: "100%" }}>Send message</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
