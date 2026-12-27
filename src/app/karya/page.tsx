import { ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Ajakan } from "@/components/beranda/ajakan";
import { GambarKarya } from "@/components/karya/gambar-karya";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { domainSitus, situs } from "@/config/site";
import { jumlahKarya, karyaIndustri, karyaLain, karyaToko, karyaUtama } from "@/data/karya";

export const metadata: Metadata = {
  title: "Karya web peserta",
  description:
    "Website, toko online, dan sistem kerja karya peserta Tekno AI Academy bersama Link Code untuk UMKM, koperasi, sekolah, dan perusahaan.",
  alternates: domainSitus ? { canonical: "/karya" } : undefined,
};

export default function HalamanKarya() {
  return (
    <>
      <div className="wadah pt-8 lg:pt-14">
        <h1 className="max-w-3xl text-[2.6rem] leading-[1.08] font-extrabold sm:text-6xl">Karya web peserta kami</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          {jumlahKarya} website dan sistem, dikerjakan peserta {situs.nama} bersama tim Link Code
          dari {situs.induk.nama}.
        </p>
      </div>

      <section aria-labelledby="judul-utama" className="wadah py-12 lg:py-16">
        <h2 id="judul-utama" className="text-3xl sm:text-4xl">Untuk usaha, koperasi, dan sekolah</h2>
        <div className="mt-8 grid gap-12 lg:gap-16">
          {karyaUtama.map((k, i) => (
            <article key={k.id} className={`grid items-center gap-5 lg:gap-12 ${i % 2 ? "lg:grid-cols-[1fr_1.35fr]" : "lg:grid-cols-[1.35fr_1fr]"}`}>
              <div className={i % 2 ? "lg:order-2" : undefined}><GambarKarya karya={k} preload={i === 0} /></div>
              <div>
                <h3 className="text-2xl sm:text-3xl">{k.nama}</h3>
                <p className="mt-1 font-semibold text-biru">{k.jenis}</p>
                <p className="mt-3">{k.guna}</p>
                <ul className="mt-4 grid gap-2">
                  {k.isi?.map((x) => (
                    <li key={x} className="flex gap-2.5"><Check aria-hidden className="mt-1 size-4 shrink-0 text-biru" />{x}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="judul-toko" className="bg-kabut">
        <div className="wadah py-14 lg:py-20">
          <h2 id="judul-toko" className="text-3xl sm:text-4xl">Toko online dan restoran</h2>
          <ul className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-3">
            {karyaToko.map((k) => (
              <li key={k.id}>
                <GambarKarya karya={k} />
                <h3 className="mt-4 text-2xl">{k.nama}</h3>
                <p className="font-semibold text-biru">{k.jenis}</p>
                <p className="mt-2">{k.guna}</p>
                {k.url && (
                  <a href={k.url} target="_blank" rel="noopener" className="mt-1 inline-flex min-h-11 items-center gap-1 font-semibold text-biru underline underline-offset-4">
                    Buka website {k.nama} <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="judul-industri" className="atas-navy bg-tinta text-white">
        <div className="wadah py-14 lg:py-20">
          <h2 id="judul-industri" className="text-3xl sm:text-4xl">Rancangan untuk industri dan lembaga</h2>
          <p className="mt-4 max-w-2xl text-lg">Platform yang dirancang mengikuti alur kerja tiap bidang.</p>
          <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {karyaIndustri.map((k) => (
              <li key={k.id}>
                <GambarKarya karya={k} />
                <h3 className="mt-4 text-2xl">{k.nama}</h3>
                <p className="font-semibold text-perak">Dirancang untuk {k.untuk}</p>
                <p className="mt-2">{k.guna}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl text-perak">Nama dan merek adalah milik masing-masing perusahaan atau lembaga.</p>
        </div>
      </section>

      <section aria-labelledby="judul-lain" className="wadah py-14 lg:py-20">
        <h2 id="judul-lain" className="text-3xl sm:text-4xl">Website dan platform lainnya</h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-3">
          {karyaLain.map((k) => (
            <li key={k.id}>
              <GambarKarya karya={k} />
              <h3 className="mt-3 text-lg leading-tight sm:text-xl">{k.nama}</h3>
              <p className="mt-1 text-muted-foreground">{k.guna}</p>
              {k.url && (
                <a href={k.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1 font-semibold text-biru underline underline-offset-4">
                  Buka website<span className="sr-only"> {k.nama}</span> <ArrowUpRight aria-hidden className="size-4 shrink-0" />
                </a>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <TombolWhatsApp pesan={`Halo ${situs.nama}, saya melihat karya peserta dan ingin belajar membuat website.`}>
            Saya mau bisa membuat website
          </TombolWhatsApp>
          <Link href="/program/web-developer-for-business" className="inline-flex min-h-11 items-center font-semibold text-biru underline underline-offset-4">
            Lihat program Web Developer
          </Link>
        </div>
      </section>
      <Ajakan />
    </>
  );
}
