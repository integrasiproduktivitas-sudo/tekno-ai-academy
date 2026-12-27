"use client";

import lebar from "./lebar-foto.json";

/**
 * Menunjuk ke foto yang sudah dikecilkan oleh scripts/kecilkan-foto.mjs.
 * Gambar kecil (logo, potret, tampilan karya) memakai `unoptimized`.
 */
export default function pemuatGambar({ src, width }: { src: string; width: number }) {
  // "/_next/static/media/kelas-besar.a1b2c3.jpg" menjadi "kelas-besar"
  const nama = src.split("/").pop()!.split(".")[0];
  const w = lebar.find((l) => l >= width) ?? lebar[lebar.length - 1];
  return `/foto-web/${nama}-${w}.webp`;
}
