import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { situs } from "@/config/site";
import { daftarUmkm, jumlahUmkmDiDepan } from "@/data/umkm";

function Deretan({ daftar }: { daftar: typeof daftarUmkm }) {
  return (
    <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
      {daftar.map((u) => (
        <li key={u.id}>
          {/* Berkasnya sudah kecil, jadi tidak perlu diolah lagi oleh server. */}
          <Image src={`/logo/umkm/${u.id}.webp`} alt={u.nama} width={240} height={156} unoptimized className="w-full bg-white" />
        </li>
      ))}
    </ul>
  );
}

export function UmkmEkosistem() {
  return (
    <section aria-labelledby="judul-umkm" className="bg-kabut">
      <div className="wadah py-14 lg:py-20">
        <h2 id="judul-umkm" className="max-w-3xl text-4xl sm:text-5xl">{daftarUmkm.length} UMKM sudah belajar AI bersama kami</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Pelaku usaha dalam ekosistem {situs.induk.nama} ini belajar memakai AI dan membuat website untuk usahanya. Usaha
          Anda bisa mulai juga.
        </p>
        <div className="mt-8"><Deretan daftar={daftarUmkm.slice(0, jumlahUmkmDiDepan)} /></div>
        <details className="group mt-2">
          <summary className="mt-4 inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-semibold text-biru underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Lihat {daftarUmkm.length - jumlahUmkmDiDepan} UMKM lainnya</span>
            <span className="hidden group-open:inline">Tutup daftar</span>
            <ChevronDown aria-hidden className="size-4 group-open:rotate-180" />
          </summary>
          <div className="mt-4"><Deretan daftar={daftarUmkm.slice(jumlahUmkmDiDepan)} /></div>
        </details>
        <TombolWhatsApp
          className="mt-5 w-full sm:w-auto"
          pesan={`Halo ${situs.nama}, saya punya usaha dan ingin belajar memakai AI serta membuat website.`}
        >
          Saya punya usaha, mau belajar
        </TombolWhatsApp>
      </div>
    </section>
  );
}
