import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { domainSitus, situs, sudahDiisi } from "@/config/site";

export const metadata: Metadata = {
  title: "Kontak dan alamat",
  description:
    "Hubungi Tekno AI Academy lewat WhatsApp atau email, atau datang ke kantor kami di Cilegon dan Yogyakarta.",
  alternates: domainSitus ? { canonical: "/kontak" } : undefined,
};

const peta = (alamat: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(alamat)}`;

export default function HalamanKontak() {
  return (
    <>
      <div className="atas-navy bg-tinta text-white">
        <div className="wadah grid gap-8 py-12 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-14 lg:py-20">
          <div>
            <h1 className="text-[2.6rem] leading-[1.08] font-extrabold sm:text-6xl">Tanya dulu, gratis</h1>
            <p className="mt-4 max-w-xl text-lg">
              Ceritakan pekerjaan Anda dan hal yang ingin dipelajari. Kami bantu memilih programnya.
            </p>
            <TombolWhatsApp className="mt-7">Mulai konsultasi</TombolWhatsApp>
          </div>
          <dl className="space-y-4 text-lg">
            <div>
              <dt className="font-semibold">WhatsApp</dt>
              <dd>{situs.whatsappTampil}</dd>
            </div>
            <div>
              <dt className="font-semibold">Email</dt>
              <dd>
                <a href={`mailto:${situs.email}`} className="inline-flex min-h-11 items-center break-all underline underline-offset-4">{situs.email}</a>
              </dd>
            </div>
            {sudahDiisi(situs.jamLayanan) && (
              <div>
                <dt className="font-semibold">Jam layanan</dt>
                <dd>{situs.jamLayanan}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      <section aria-labelledby="judul-kantor" className="wadah py-16 lg:py-24">
        <h2 id="judul-kantor" className="text-4xl sm:text-5xl">Kantor kami</h2>
        <p className="mt-3 text-lg text-muted-foreground">Beri tahu kami lewat WhatsApp sebelum datang.</p>
        <div className="mt-8 grid gap-x-14 sm:grid-cols-2">
          {situs.kantor.map((k) => (
            <div key={k.kota} className="border-t-2 border-tinta py-6">
              <h3 className="text-3xl text-biru">{k.kota}</h3>
              <address className="mt-2 text-lg not-italic">{k.alamat}</address>
              <a href={peta(k.alamat.includes(k.kota) ? k.alamat : `${k.alamat}, ${k.kota}`)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-semibold text-biru underline-offset-4 hover:underline">
                Cari di Google Maps<span className="sr-only"> kantor {k.kota}</span> <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="judul-lain" className="bg-kabut">
        <div className="wadah grid gap-10 py-14 sm:grid-cols-2 sm:gap-14 lg:py-20">
          <div>
            <h2 id="judul-lain" className="text-3xl">Ikuti kegiatan kami</h2>
            <ul className="mt-4">
              {situs.medsos.map((m) => (
                <li key={m.url} className="border-t border-biru/25">
                  <a href={m.url} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-between gap-4 text-lg font-medium underline-offset-4 hover:underline">
                    {m.nama} <ArrowUpRight aria-hidden className="size-5 text-biru" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl">Untuk tim perusahaan</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Isi form singkat supaya penawaran sesuai dengan jumlah peserta dan kebutuhan tim.
            </p>
            <Link href="/perusahaan#penawaran" className="mt-3 inline-flex min-h-11 items-center text-lg font-semibold text-biru underline underline-offset-4">
              Minta penawaran
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
