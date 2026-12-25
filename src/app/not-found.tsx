import type { Metadata } from "next";
import Link from "next/link";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Halaman tidak ditemukan" };

export default function TidakDitemukan() {
  return (
    <section className="wadah py-24">
      <h1 className="text-4xl">Halaman ini belum tersedia</h1>
      <p className="mt-4 max-w-md text-lg text-muted-foreground">
        Kembali ke beranda untuk memilih program, atau tanyakan langsung lewat WhatsApp.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="xl"><Link href="/">Ke beranda</Link></Button>
        <TombolWhatsApp />
      </div>
    </section>
  );
}
