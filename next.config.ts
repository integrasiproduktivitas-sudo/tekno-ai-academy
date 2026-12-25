import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
