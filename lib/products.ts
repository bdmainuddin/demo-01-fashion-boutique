export type Product = {
  slug: string;
  name: string;
  nameBn: string;
  category: "saree" | "three-piece" | "kurti" | "gift";
  price: number;
  oldPrice?: number;
  image: string;
  gallery: string[];
  colors: string[];
  sizes: string[];
  short: string;
  story: string;
  care: string[];
  tag?: string;
};

export const products: Product[] = [
  {
    slug: "rani-rang-saree", name: "Rani Rang Silk Saree", nameBn: "রাণী রং সিল্ক শাড়ি",
    category: "saree", price: 4850, oldPrice: 5900, image: "/images/product-1.webp",
    gallery: ["/images/product-1.webp", "/images/detail-1.webp"],
    colors: ["Oxblood", "Ivory", "Emerald"], sizes: ["Free"],
    short: "হাতে বোনা জামদানি সীমান্ত সহ নরম মাল্টি সিল্ক — বিবাহ ও উৎসবের জন্য।",
    story: "বাংলাদেশের traditional জামদানি কারুশিল্প থেকে অনুপ্রাণিত এই শাড়িটি আধুনিক ড্র্যাপের জন্য হালকা। প্রতিটি পিস হাতে finishing করা হয়, তাই দুটি শাড়ি কখনো একই রকম হয় না।",
    care: ["শুকনো কাপড়ে মুছুন", "মেশিনে ধোবেন না", "ছায়ায় শুকান"], tag: "Bestseller",
  },
  {
    slug: "meghna-three-piece", name: "Meghna Three-Piece Set", nameBn: "মেঘনা থ্রি-পিস সেট",
    category: "three-piece", price: 6250, image: "/images/product-2.webp",
    gallery: ["/images/product-2.webp", "/images/detail-2.webp"],
    colors: ["Sand", "Midnight", "Rose"], sizes: ["S", "M", "L", "XL"],
    short: "কটন-linen মিশ্র কাপড়ে তৈরি অফিস-টু-ইভেনিং থ্রি-পিস — দিনভর আরামদায়ক।",
    story: "শ্বাসপ্রশ্বাসযোগ্য কাপড়, পরিপাটি সিলাই এবং সামান্য হাতের কাজ — এই সেটটি এমনভাবে তৈরি যা সকালের মিটিং থেকে সন্ধ্যার আড্ডা পর্যন্ত চলে যায়।",
    care: ["ঠান্ডা পানিতে হাতে ধোন", "ইস্ত্রি মাঝারি তাপে"], tag: "New",
  },
  {
    slug: "sylhet-soft-cotton", name: "Sylhet Soft Cotton Saree", nameBn: "সিলেট সফট কটন শাড়ি",
    category: "saree", price: 3100, image: "/images/product-3.webp",
    gallery: ["/images/product-3.webp", "/images/detail-3.webp"],
    colors: ["Ivory", "Sky", "Moss"], sizes: ["Free"],
    short: "গ্রীষ্মের জন্য হালকা, রোজকার ব্যবহারের জন্য উপযোগী — কোমল কটন।",
    story: "সিলেটের চা-বাগানের সবুজ থেকে রঙ নেওয়া এই কটন শাড়ি হালকা ও শীতল। দৈনন্দিন পরিধানে পাশাপাশি অনুষ্ঠানেও মানানসই।",
    care: ["মেশিনে ধোয়া যাবে", "separate রঙে ধোন"],
  },
  {
    slug: "padma-kurti", name: "Padma Embroidered Kurti", nameBn: "পদ্ম এমব্রয়ডারি কুর্টি",
    category: "kurti", price: 2450, oldPrice: 2900, image: "/images/product-4.webp",
    gallery: ["/images/product-4.webp", "/images/detail-4.webp"],
    colors: ["Gold", "Teal", "Black"], sizes: ["S", "M", "L", "XL"],
    short: "হাতের এমব্রয়ডারি ও ছোট্ট মিরর ওয়ার্ক — সাধারণ দিনে বিশেষ অনুভূতি।",
    story: "কলার ও হাতার আশপাশে করা সূক্ষ্ম এমব্রয়ডারি এই কুর্টিকে আলাদা করে। কাপড় নরম, ফিটিং সোয়াবলি, এবং রঙ বারবার ধোয়ার পরেও ধরে রাখে।",
    care: ["উল্টো করে ধোন", "ব্লিচAvoid করুন"], tag: "Handwork",
  },
  {
    slug: "nomor-nights", name: "Nomor Nights Kaftan", nameBn: "নোমোর নাইটস কাফতান",
    category: "kurti", price: 1950, image: "/images/product-5.webp",
    gallery: ["/images/product-5.webp", "/images/detail-5.webp"],
    colors: ["Midnight", "Wine"], sizes: ["Free"],
    short: "ঢিলা ফিটিংয়ের কাফতান — ঘরে বা ছুটিতে হালকা ও নিখুঁত।",
    story: "সিন্থেটিক সিল্কের হালকা ঝলমলে,এই কাফতান শরীরে ভার বয় না। সামনের ছোট্ট slits এবং এবং হাতের কাজ একে সাধারণ নাইটওয়্যার থেকে আলাদা করে।",
    care: ["হাতে ধোয়া উত্তম", "শুকানোর সময় টানবেন না"],
  },
  {
    slug: "shaadi-edit", name: "Shaadi Edit — Bridal Saree", nameBn: "শাদি এডিট — ব্রাইডাল শাড়ি",
    category: "saree", price: 12500, image: "/images/product-6.webp",
    gallery: ["/images/product-6.webp", "/images/detail-6.webp"],
    colors: ["Oxblood", "Gold"], sizes: ["Free"],
    short: "বিয়ের দিনের জন্য ভারী জরি ও হাতের কাজ — সীমিত সংখ্যায়।",
    story: "এই পিসটি তৈরি হয়েছে ১২ দিনের হাতের কাজ দিয়ে। জরি, ছোট্ট seqin এবং কিনারার কাজ একসাথে মিলে একটি such Kate দেয় যা ছবিতে দারুণ দেখায়।",
    care: ["ড্রাই ক্লিনিং করুন", "ফোল্ড করার সময় tissue ব্যবহার"], tag: "Limited",
  },
  {
    slug: "office-linen", name: "Office Linen Co-ord", nameBn: "অফিস লিনেন কো-অর্ড",
    category: "three-piece", price: 5400, image: "/images/product-7.webp",
    gallery: ["/images/product-7.webp", "/images/detail-7.webp"],
    colors: ["Sand", "Charcoal"], sizes: ["S", "M", "L", "XL"],
    short: "মিনিমাল,layered লুক — শার্ট ও প্যান্ট আলাদা করেও পরা যায়।",
    story: "লিনেনের প্রাকৃতিক ভাঁজ এবং নিখুঁত কাটিং এই কো-অর্ডকে অফিসের জন্য আদর্শ করে। দুটি পিস আলাদা করেও অন্য কাপড়ের সাথে মেলানো যায়।",
    care: ["মেশিনে ধোয়া যাবে", "কম তাপে ইস্ত্রি"],
  },
  {
    slug: "gift-box", name: "Tanter Chhoya Gift Box", nameBn: "তাঁতের ছোঁয়া গিফট বক্স",
    category: "gift", price: 1650, image: "/images/product-8.webp",
    gallery: ["/images/product-8.webp", "/images/detail-8.webp"],
    colors: ["Ivory"], sizes: ["Free"],
    short: "দুটি ছোট উপহার — ওড়না ও হাতে বানানো কার্ড, সুন্দর বক্সে বন্দি।",
    story: "উপহার দেওয়ার ঝামেলা কমাতে আমরা এই ছোট্ট বক্সটি বানিয়েছি। ভেতরে থাকে একটি হাতে বোনা ওড়না এবং একটি হাতে লেখা কার্ড — আপনার বার্তা আমরা যোগ করে দিই।",
    care: ["উপহার হিসেবেই প্রস্তুত"], tag: "Gift",
  },
];

export const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "saree", label: "Saree" },
  { key: "three-piece", label: "Three-Piece" },
  { key: "kurti", label: "Kurti" },
  { key: "gift", label: "Gift" },
] as const;

export const money = (n: number) => "৳ " + n.toLocaleString("en-IN");
export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
