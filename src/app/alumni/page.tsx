import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import foto from "../../../public/foto/presentasi-usaha.jpg";
import { LogoTempat } from "@/components/alumni/logo-tempat";
import { PenyaringAlumni, TampilanAlumni } from "@/components/alumni/penyaring-alumni";
import { VideoAlumni } from "@/components/alumni/video-alumni";
import { Ajakan } from "@/components/beranda/ajakan";
import { domainSitus } from "@/config/site";
import { daftarAlumni } from "@/data/alumni";
import { daftarProgram } from "@/data/program";
import { tempatBekerja, tempatMagang } from "@/data/tempat-kerja";

export const metadata: Metadata = {
  title: "Alumni dan proyeknya",
  description:
    "Kenali alumni Tekno AI Academy dan proyek mereka bersama mitra UMKM: website, administrasi, keuangan, produksi, mutu, dan keselamatan kerja.",
  alternates: domainSitus ? { canonical: "/alumni" } : undefined,
};

export default function HalamanAlumni() {
  // Program yang sudah punya cerita tampil lebih dulu.
  const kelompok = daftarProgram
    .map(({ slug, nama }) => ({ slug, nama, cerita: daftarAlumni.filter((a) => a.program === slug) }))
    .sort((a, b) => Number(b.cerita.length > 0) - Number(a.cerita.length > 0));

  return (
    <>
      <div className="wadah grid items-end gap-8 pt-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pt-14">
        <div className="lg:pb-14">
          <h1 className="text-[2.6rem] leading-[1.08] font-extrabold sm:text-6xl">Mereka belajar dari usaha yang nyata</h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Alumni mendampingi mitra UMKM dan mengerjakan kebutuhan mereka. Lihat siapa mereka, apa yang dikerjakan,
            dan tempat mereka berkarier atau magang setelahnya.
          </p>
        </div>
        <Image
          src={foto}
          alt="Peserta menyimak pembahasan contoh produk di layar ruang kelas"
          preload
          fetchPriority="high"
          sizes="(min-width: 1152px) 500px, (min-width: 1024px) 44vw, 100vw"
          className="aspect-[4/3] w-full object-cover"
        />
      </div>
      <Suspense fallback={<TampilanAlumni kelompok={kelompok} />}>
        <PenyaringAlumni kelompok={kelompok} />
      </Suspense>
      <section aria-labelledby="judul-tempat" className="bg-kabut">
        <div className="wadah py-16 lg:py-24">
          <h2 id="judul-tempat" className="text-4xl sm:text-5xl">Tempat alumni berkarier</h2>
          <div className="mt-8"><LogoTempat daftar={tempatBekerja} bernama /></div>
          <h3 className="mt-12 text-2xl">Tempat alumni magang</h3>
          <div className="mt-5"><LogoTempat daftar={tempatMagang} bernama /></div>
          <p className="mt-10 max-w-3xl text-muted-foreground">
            Daftar ini mengikuti cerita alumni saat kisahnya ditulis. Logo milik masing-masing perusahaan atau lembaga,
            tidak berarti kerja sama resmi dengan kami, dan bukan jaminan penempatan kerja.
          </p>
          <Link href="/karier#magang" className="mt-3 inline-flex min-h-11 items-center font-semibold text-biru underline underline-offset-4">
            Lihat peluang magang di ekosistem Link Productive
          </Link>
        </div>
      </section>
      <VideoAlumni />
      <Ajakan />
    </>
  );
}
