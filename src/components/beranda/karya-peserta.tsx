import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { GambarKarya } from "@/components/karya/gambar-karya";
import { jumlahKarya, karyaToko, karyaUtama } from "@/data/karya";

export function KaryaPeserta() {
  const pilihan = [...karyaUtama, ...karyaToko].filter((k) => k.tampilDiBeranda);
  return (
    <section aria-labelledby="judul-karya">
      <div className="wadah py-16 lg:py-24">
        <h2 id="judul-karya" className="max-w-3xl text-4xl sm:text-5xl">Karya web peserta kami</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Website dan sistem untuk UMKM, koperasi, sekolah, dan perusahaan, dikerjakan bersama tim Link Code.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-3">
          {pilihan.map((k) => (
            <li key={k.id}>
              <GambarKarya karya={k} />
              <h3 className="mt-3 text-lg leading-tight sm:text-xl">{k.nama}</h3>
              <p className="mt-1 text-muted-foreground">{k.jenis}</p>
            </li>
          ))}
        </ul>
        <Link href="/karya" className="mt-6 inline-flex min-h-11 items-center gap-1.5 font-semibold text-biru underline-offset-4 hover:underline">
          Lihat semua {jumlahKarya} karya <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </section>
  );
}
