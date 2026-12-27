/**
 * Membuat ukuran kecil dari setiap foto di public/foto/ ke public/foto-web/.
 * Jalan otomatis sebelum `npm run dev` dan `npm run build`, supaya situs
 * tidak bergantung pada kuota pengolah gambar milik hosting.
 */
import { mkdir, readdir, rm } from "node:fs/promises";
import { parse } from "node:path";
import sharp from "sharp";
import lebar from "../src/lib/lebar-foto.json" with { type: "json" };

const asal = "public/foto";
const tujuan = "public/foto-web";

await rm(tujuan, { recursive: true, force: true });
await mkdir(tujuan, { recursive: true });
const foto = (await readdir(asal)).filter((f) => f.endsWith(".jpg"));
await Promise.all(
  foto.flatMap((f) =>
    lebar.map((w) =>
      sharp(`${asal}/${f}`).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 74 }).toFile(`${tujuan}/${parse(f).name}-${w}.webp`),
    ),
  ),
);
console.log(`${foto.length} foto dikecilkan.`);
