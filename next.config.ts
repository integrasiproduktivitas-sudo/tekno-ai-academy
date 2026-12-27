import type { NextConfig } from "next";
import lebarFoto from "./src/lib/lebar-foto.json";

const nextConfig: NextConfig = {
  // Foto dikecilkan saat build (scripts/kecilkan-foto.mjs), tanpa kuota gambar hosting.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/pemuat-gambar.ts",
    deviceSizes: lebarFoto.slice(1),
    imageSizes: lebarFoto.slice(0, 1),
  },
  // Alamat lama dari Vercel dialihkan ke alamat utama, halaman per halaman.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "tekno-ai-academy.vercel.app" }],
        destination: "https://teknoai.linkproductive.com/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
