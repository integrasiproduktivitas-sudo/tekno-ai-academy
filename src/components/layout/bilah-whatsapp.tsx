"use client";

import { usePathname } from "next/navigation";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";

/** Bilah tetap di bawah layar HP. */
export function IsiBilah({ program, tim }: { program?: string; tim?: boolean }) {
  return (
    <aside
      aria-label="Konsultasi cepat"
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-white px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden"
    >
      <TombolWhatsApp program={program} tim={tim} className="w-full">
        {program ? "Tanya program ini" : "Konsultasi gratis"} via WhatsApp
      </TombolWhatsApp>
    </aside>
  );
}

/** Di halaman program, pesannya menyebut nama program itu. */
export function BilahWhatsApp({ namaProgram }: { namaProgram: Record<string, string> }) {
  const alamat = usePathname();
  const slug = alamat.match(/^\/program\/([^/]+)/)?.[1];
  return <IsiBilah program={slug ? namaProgram[slug] : undefined} tim={alamat === "/perusahaan"} />;
}
