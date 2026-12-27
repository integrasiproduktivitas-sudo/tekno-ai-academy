import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import foto from "../../../public/foto/sesi-mentor.jpg";
import fotoStan from "../../../public/foto/pameran-stan.jpg";
import { Ajakan } from "@/components/beranda/ajakan";
import { domainSitus, situs } from "@/config/site";

export const metadata: Metadata = {
  title: "Tentang kami",
  description:
    "Tekno AI Academy adalah sekolah coding dan AI untuk kerja dan bisnis, bagian dari ekosistem Link Productive.",
  alternates: domainSitus ? { canonical: "/tentang" } : undefined,
};

/* Sumber: linkproductive.com/vision-mission dan linkproductive.com/kabar-2026 */
const perjalanan = [
  { tahun: "2014", isi: "Mulai membuat website dan aplikasi untuk UMKM bersama mahasiswa." },
  { tahun: "2016", isi: "Mulai rutin mengadakan pelatihan berbasis proyek untuk mahasiswa di beberapa kota." },
  { tahun: "2021", isi: "PT Integrasi Produktivitas Indonesia dibentuk dengan merek Link Productive." },
  { tahun: "2026", isi: "Membuka stan di Manufacturing Indonesia Series, JIExpo Kemayoran, dan memamerkan sistem AI dan IoT untuk industri." },
];

const caraMengajar = [
  { judul: "Mulai dari nol", isi: "Anda tidak perlu latar belakang IT. Materi disusun dari dasar dan naik bertahap." },
  { judul: "Praktik dengan proyek nyata", isi: "Latihan diambil dari pekerjaan kantor, usaha, dan industri. Alumni kami juga mendampingi mitra UMKM." },
  { judul: "Didampingi mentor", isi: "Anda bisa bertanya saat buntu dan mendapat masukan atas hasil kerja Anda." },
  { judul: "Online atau offline", isi: "Belajar dari tempat Anda, atau datang ke kelas. Kantor kami ada di Cilegon dan Yogyakarta." },
];

export default function HalamanTentang() {
  return (
    <>
      <div className="wadah grid items-end gap-8 pt-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pt-14">
        <div className="lg:pb-14">
          <h1 className="text-[2.6rem] leading-[1.08] font-extrabold sm:text-6xl">Teknologi lebih mudah dipelajari sambil dikerjakan</h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            {situs.nama} adalah sekolah coding dan AI untuk kerja dan bisnis. Kami mengajar karyawan, pemilik usaha,
            mahasiswa, dan tim industri memakai teknologi untuk pekerjaan mereka sendiri.
          </p>
        </div>
        <Image
          src={foto}
          alt="Mentor dan peserta duduk bersama membahas latihan di ruang kelas"
          preload
          fetchPriority="high"
          sizes="(min-width: 1152px) 500px, (min-width: 1024px) 44vw, 100vw"
          className="aspect-[4/3] w-full object-cover"
        />
      </div>

      <section aria-labelledby="judul-induk" className="atas-navy bg-tinta text-white">
        <div className="wadah grid gap-6 py-14 lg:grid-cols-[1fr_1.7fr] lg:gap-14 lg:py-20">
          <div>
            <h2 id="judul-induk" className="text-4xl sm:text-5xl">Bagian dari Link Productive</h2>
            <Image
              src={fotoStan}
              alt="Stan Link Productive di pameran Manufacturing Indonesia Series 2026"
              sizes="(min-width: 1024px) 380px, 100vw"
              className="mt-8 aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="text-lg">
            <p>
              {situs.nama} berada dalam ekosistem {situs.induk.nama}, yang dikelola {situs.induk.badanHukum}.
            </p>
            <p className="mt-3 text-perak">Pengalaman mengajar kami tumbuh dari perjalanan Link Productive:</p>
            <dl className="mt-5">
              {perjalanan.map((t) => (
                <div key={t.tahun} className="grid grid-cols-[4.5rem_1fr] gap-3 border-t border-perak/40 py-4">
                  <dt className="font-judul text-2xl leading-7 font-bold text-terang">{t.tahun}</dt>
                  <dd>{t.isi}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex flex-wrap gap-x-8">
              <Link href="/karier#magang" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                Lihat merek dalam ekosistem
              </Link>
              <a href={situs.induk.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                Buka website {situs.induk.nama}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="judul-mengajar" className="wadah grid gap-8 py-16 lg:grid-cols-[1fr_1.7fr] lg:gap-14 lg:py-24">
        <h2 id="judul-mengajar" className="text-4xl sm:text-5xl">Cara kami mengajar</h2>
        <dl>
          {caraMengajar.map((c) => (
            <div key={c.judul} className="grid gap-1 border-t py-5 sm:grid-cols-[1fr_1.4fr] sm:gap-6">
              <dt className="font-judul text-xl font-bold">{c.judul}</dt>
              <dd className="text-muted-foreground">{c.isi}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="judul-jujur" className="bg-kabut">
        <div className="wadah grid gap-6 py-16 lg:grid-cols-[1fr_1.7fr] lg:gap-14 lg:py-20">
          <h2 id="judul-jujur" className="text-4xl sm:text-5xl">Yang tidak kami janjikan</h2>
          <div className="text-lg">
            <p>
              Kami tidak menjamin pekerjaan atau penghasilan setelah kelas selesai. Yang kami bantu adalah latihan,
              masukan, dan proyek yang bisa Anda tunjukkan.
            </p>
            <Link href="/alumni" className="mt-4 inline-flex min-h-11 items-center font-semibold text-biru underline underline-offset-4">
              Lihat proyek alumni
            </Link>
          </div>
        </div>
      </section>

      <Ajakan />
    </>
  );
}
