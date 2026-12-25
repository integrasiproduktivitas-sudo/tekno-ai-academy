import type { MetadataRoute } from "next";
import { domainSitus, situs } from "@/config/site";
import { daftarProgram } from "@/data/program";

/** Kosong sampai domain diisi di src/config/site.ts. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!domainSitus) return [];
  const alamat = [...situs.menu.map((m) => (m.href === "/" ? "" : m.href)), ...daftarProgram.map((p) => `/program/${p.slug}`)];
  return alamat.map((a) => ({ url: `${domainSitus}${a}` }));
}
