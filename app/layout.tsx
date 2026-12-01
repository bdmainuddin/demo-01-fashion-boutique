import type { Metadata } from "next";
import { Playfair_Display, Inter, Hind_Siliguri } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import { Header, Footer } from "@/components/site-chrome";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });
const bn = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "600"], variable: "--font-bangla", display: "swap", preload: false });

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mainuddin.com.bd";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "তাঁতের ছোঁয়া — সারি, থ্রি-পিস ও কুর্টি | ঢাকা",
  description: "হাতে বোনা কাপড়, আধুনিক ড্র্যাপে। সিল্ক সারি, থ্রি-পিস সেট ও এমব্রয়ডারি কুর্টি — ক্যাশ অন ডেলিভারি সহ সারা বাংলাদেশে।",
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${display.variable} ${body.variable} ${bn.variable}`}>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
