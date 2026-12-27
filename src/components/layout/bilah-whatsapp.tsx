"use client";

import { usePathname } from "next/navigation";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { cn } from "@/lib/utils";

const gaya = "px-2 has-[>svg]:px-2";

/** Bilah tetap di bawah layar HP. */
export function IsiBilah({ program, tim }: { program?: string; tim?: boolean }) {
  return (
    <aside
      aria-label="Konsultasi cepat"
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-white px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden"
    >
      {tim ? (
        <TombolWhatsApp tim className="w-full">Konsultasi gratis via WhatsApp</TombolWhatsApp>
      ) : (
        <div className="grid grid-cols-2 gap-2.5">
          {program ? (
            <>
              <TombolWhatsApp program={program} tanya="biaya" className={gaya}>Tanya biaya</TombolWhatsApp>
              <TombolWhatsApp program={program} tanya="jadwal" variant="outline" className={cn(gaya, "border-biru text-biru")}>Cek jadwal</TombolWhatsApp>
            </>
          ) : (
            <>
              <TombolWhatsApp gratis className={gaya}>Coba gratis</TombolWhatsApp>
              <TombolWhatsApp variant="outline" className={cn(gaya, "border-biru text-biru")}>Konsultasi</TombolWhatsApp>
            </>
          )}
        </div>
      )}
    </aside>
  );
}

/** Di halaman program, pesannya menyebut nama program itu. */
export function BilahWhatsApp({ namaProgram }: { namaProgram: Record<string, string> }) {
  const alamat = usePathname();
  const slug = alamat.match(/^\/program\/([^/]+)/)?.[1];
  return <IsiBilah program={slug ? namaProgram[slug] : undefined} tim={alamat === "/perusahaan"} />;
}
