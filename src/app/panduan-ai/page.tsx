import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import foto from "../../../public/foto/praktik-website.jpg";
import { DaftarAlat } from "@/components/panduan/daftar-alat";
import { SalinPerintah } from "@/components/panduan/salin-perintah";
import { PelatihanGratis } from "@/components/pelatihan-gratis";
import { domainSitus } from "@/config/site";
import { aiPerBagian, bagianPerintah, pakaiAman, tugasAi } from "@/data/panduan-ai";
import { ambilProgram } from "@/data/program";

export const metadata: Metadata = {
  title: "Panduan AI untuk produktivitas kerja",
  description:
    "Pekerjaan yang bisa dibantu AI, pilihan alatnya, contoh perintah berbahasa Indonesia, dan cara memakainya dengan aman.",
  alternates: domainSitus ? { canonical: "/panduan-ai" } : undefined,
};

export default function HalamanPanduanAi() {
  return (
    <>
      <div className="wadah grid items-end gap-8 pt-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pt-14">
        <div className="lg:pb-14">
          <h1 className="text-[2.6rem] leading-[1.08] font-extrabold sm:text-6xl">AI apa yang cocok untuk pekerjaan Anda?</h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Mulai dari pekerjaan yang paling sering Anda ulang. Pilih satu alat, coba contoh perintahnya, lalu sesuaikan.
          </p>
        </div>
        <Image
          src={foto}
          alt="Peserta mengerjakan latihan di laptop bersama-sama"
          preload
          fetchPriority="high"
          sizes="(min-width: 1152px) 500px, (min-width: 1024px) 44vw, 100vw"
          className="aspect-[6/5] w-full object-cover"
        />
      </div>

      <nav aria-label="Pekerjaan yang bisa dibantu AI" className="bg-tinta text-white">
        <ul className="wadah grid gap-x-10 py-8 sm:grid-cols-2">
          {tugasAi.map((t) => (
            <li key={t.id}>
              <a href={`#${t.id}`} className="inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline">{t.tugas}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wadah py-8 lg:py-14">
        {tugasAi.map((t) => (
          <section key={t.id} id={t.id} aria-labelledby={`judul-${t.id}`} className="grid scroll-mt-20 gap-6 border-b py-10 last:border-b-0 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 id={`judul-${t.id}`} className="text-3xl">{t.tugas}</h2>
              <p className="mt-3 text-lg text-muted-foreground">{t.bantuan}</p>
              <div className="mt-4 text-lg">
                <p className="text-muted-foreground">Pilihan alat</p>
                <DaftarAlat alat={t.alat} className="mt-1 font-semibold text-biru-tua" />
              </div>
            </div>
            <div className="self-start bg-kabut p-5 sm:p-6">
              <h3 className="text-base font-semibold">Contoh perintah</h3>
              <p className="mt-2 text-lg">{t.contoh}</p>
              <SalinPerintah teks={t.contoh} tugas={t.tugas} />
            </div>
          </section>
        ))}
        <p className="mt-8 max-w-3xl text-muted-foreground">
          Ini panduan umum, dan alat yang dipakai di kelas bisa berbeda. Fitur, harga, dan batas pemakaian tiap alat bisa
          berubah, jadi cek situs resminya sebelum berlangganan. Logo adalah milik perusahaan masing-masing dan bukan tanda
          kerja sama.
        </p>
      </div>

      <section aria-labelledby="judul-perintah" className="bg-tinta text-white">
        <div className="wadah grid gap-8 py-14 lg:grid-cols-[1fr_1.7fr] lg:gap-14 lg:py-20">
          <div>
            <h2 id="judul-perintah" className="text-4xl sm:text-5xl">Perintah yang jelas, hasil yang lebih pas</h2>
            <p className="mt-4 text-lg text-perak">Sebutkan empat hal ini. Kalau hasilnya kurang tepat, minta perbaikan satu per satu.</p>
          </div>
          <dl>
            {bagianPerintah.map((b) => (
              <div key={b.nama} className="grid gap-1 border-t border-white/40 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="text-xl font-semibold text-terang">{b.nama}</dt>
                <dd className="text-lg">{b.isi}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="judul-bagian" className="wadah grid gap-8 py-16 lg:grid-cols-[1fr_1.7fr] lg:gap-14 lg:py-24">
        <h2 id="judul-bagian" className="text-4xl sm:text-5xl">Contoh menurut bagian kerja</h2>
        <ul>
          {aiPerBagian.map((b) => (
            <li key={b.bagian} className="border-t py-5">
              <h3 className="text-xl sm:text-2xl">{b.bagian}</h3>
              <p className="mt-1 text-lg text-muted-foreground">{b.isi}</p>
              <Link href={`/program/${b.program}`} className="mt-1 inline-flex min-h-11 items-center font-medium text-biru underline underline-offset-4">
                {ambilProgram(b.program)!.nama}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="judul-aman" className="bg-kabut">
        <div className="wadah py-16 lg:py-24">
          <h2 id="judul-aman" className="text-4xl sm:text-5xl">Pakai AI dengan aman</h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {pakaiAman.map((a) => (
              <li key={a.judul}>
                <h3 className="text-2xl">{a.judul}</h3>
                <p className="mt-2 text-lg text-muted-foreground">{a.isi}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PelatihanGratis />
    </>
  );
}
