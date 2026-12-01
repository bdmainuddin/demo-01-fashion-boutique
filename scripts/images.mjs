#!/usr/bin/env node
/** Bespoke image set for Site #01 — real Unsplash photography, locally WebP-encoded. */
import sharp from "sharp";
import { writeFile, mkdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public/images");
await mkdir(out, { recursive: true });
const KEY = process.env.UNSPLASH_ACCESS_KEY;
if (!KEY) { console.error("UNSPLASH_ACCESS_KEY required"); process.exit(1); }

async function search(q, n = 10) {
  const r = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(q)}&per_page=${n}&orientation=portrait`, {
    headers: { Authorization: `Client-ID ${KEY}` },
  });
  if (!r.ok) throw new Error(`unsplash ${r.status}`);
  const j = await r.json();
  return (j.results ?? []).map((x) => x.urls.regular);
}

const sets = [];
sets.push(...await search("saree woman elegant", 10));
sets.push(...await search("indian bridal fashion textile", 10));
sets.push(...await search("handloom weaving fabric", 5));
console.log("photo urls:", sets.length);

const HERO = sets[0];
const ED1 = sets[12] ?? sets[2];
const ED2 = sets[15] ?? sets[4];
const targets = [
  { file: "hero.webp", url: HERO, w: 1280, q: 78 },
  { file: "editorial-1.webp", url: ED1, w: 640, q: 75 },
  { file: "editorial-2.webp", url: ED2, w: 640, q: 75 },
  { file: "og.webp", url: HERO, w: 1200, q: 78, h: 630 },
];
for (let i = 1; i <= 8; i++) {
  targets.push({ file: `product-${i}.webp`, url: sets[(i * 2) % sets.length], w: 640, q: 75 });
  targets.push({ file: `detail-${i}.webp`, url: sets[(i * 2 + 1) % sets.length], w: 640, q: 75 });
}

let made = 0;
for (const t of targets) {
  if (!t.url) throw new Error("no image URL for " + t.file);
  const res = await fetch(t.url);
  if (!res.ok) throw new Error(`download ${t.file}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const image = sharp(buf).resize({ width: t.w, ...(t.h ? { height: t.h, fit: "cover" } : {}) });
  let webp = await image.webp({ quality: t.q }).toBuffer();
  const limit = t.w === 1280 ? 100 * 1024 : 45 * 1024;
  for (const q of [70, 60, 50, 40]) {
    if (webp.length <= limit) break;
    webp = await sharp(buf).resize({ width: t.w, ...(t.h ? { height: t.h, fit: "cover" } : {}) }).webp({ quality: q }).toBuffer();
  }
  await writeFile(join(out, t.file), webp);
  made++;
}
console.log(`images written: ${made}`);
for (const t of targets) {
  const { stat } = await import("node:fs/promises");
  const s = await stat(join(out, t.file));
  const limit = t.w === 1280 ? 100 * 1024 : 45 * 1024;
  if (s.size < 2048 || s.size > limit) throw new Error(`${t.file} invalid size ${s.size}`);
}
console.log("image validation: OK");
