import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import foto from "../../../public/foto/kelas-besar.jpg";
import { KarierAlumni } from "@/components/alumni/karier-alumni";
import { Potret } from "@/components/alumni/potret";
import { Ajakan } from "@/components/beranda/ajakan";
import { PeluangMagang } from "@/components/karier/peluang-magang";
import { domainSitus } from "@/config/site";
import { daftarAlumni } from "@/data/alumni";
import { bidangKarier, langkahKarier } from "@/data/karier";
import { ambilProgram } from "@/data/program";

export const metadata: Metadata = {
  title: "Karier dengan AI dan teknologi",
  description:
    "Kenali bidang kerja yang memakai AI: website, IoT, administrasi, keuangan, video, data, dan industri. Lengkap dengan ide portofolio dan peluang magang.",
  alternates: domainSitus ? { canonical: "/karier" } : undefined,
};

export default function HalamanKarier() {
  return (
    <>
      <section className="bg-tinta text-white">
        <div className="wadah grid items-end gap-8 pt-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pt-14">
          <div className="lg:pb-14">
            <h1 className="text-[2.6rem] leading-[1.08] font-extrabold sm:text-6xl">
              Berkarier dengan <span className="text-terang">AI dan teknologi</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-perak">
              AI dipakai di hampir semua bidang, bukan hanya oleh programmer. Pilih bidang Anda, lalu lihat posisinya,
              yang perlu dipelajari, dan proyek pertama yang bisa dibuat.
            </p>
          </div>
          <Image
            src={foto}
            alt="Suasana kelas dengan peserta di beberapa meja"
            preload
            fetchPriority="high"
            sizes="(min-width: 1152px) 500px, (min-width: 1024px) 44vw, 100vw"
            className="aspect-[6/5] w-full object-cover"
          />
        </div>
      </section>

      <nav aria-label="Bidang karier" className="bg-biru text-white">
        <ul className="wadah grid gap-x-10 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {bidangKarier.map((b) => (
            <li key={b.id}>
              <a href={`#${b.id}`} className="inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline">{b.bidang}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wadah py-8 lg:py-14">
        {bidangKarier.map((b) => {
          const alumni = daftarAlumni.filter((a) => b.alumni?.includes(a.id));
          return (
            <section key={b.id} id={b.id} aria-labelledby={`judul-${b.id}`} className="grid scroll-mt-20 gap-6 border-b py-12 last:border-b-0 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
              <div>
                <h2 id={`judul-${b.id}`} className="text-3xl text-biru sm:text-4xl">{b.bidang}</h2>
                <p className="mt-3 text-lg">{b.ringkas}</p>
                <Link href={`/program/${b.program}`} className="mt-3 inline-flex min-h-11 items-center font-medium text-biru underline underline-offset-4">
                  {ambilProgram(b.program)!.nama}
                </Link>
              </div>
              <div>
                <dl className="space-y-5 text-lg">
                  <div><dt className="font-semibold">Contoh posisi</dt><dd className="mt-1 text-muted-foreground">{b.posisi.join(", ")}</dd></div>
                  <div><dt className="font-semibold">Peran AI</dt><dd className="mt-1 text-muted-foreground">{b.peranAi}</dd></div>
                  <div><dt className="font-semibold">Yang perlu dipelajari</dt><dd className="mt-1 text-muted-foreground">{b.dipelajari}</dd></div>
                  <div className="bg-kabut p-5"><dt className="font-semibold text-biru-tua">Ide proyek pertama</dt><dd className="mt-1">{b.portofolio}</dd></div>
                </dl>
                {alumni.length > 0 && (
                  <div className="mt-7">
                    <h3 className="text-lg font-semibold">Alumni di bidang ini</h3>
                    <ul className="mt-3 grid gap-5 sm:grid-cols-2">
                      {alumni.map((a) => (
                        <li key={a.id} className="grid grid-cols-[4.5rem_1fr] gap-4">
                          <Potret alumni={a} sizes="72px" className="self-start" />
                          <div className="[&>p]:mt-1"><p className="font-semibold">{a.nama}</p><KarierAlumni alumni={a} /></div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <section aria-labelledby="judul-langkah" className="bg-tinta text-white">
        <div className="wadah grid gap-8 py-14 lg:grid-cols-[1fr_1.7fr] lg:gap-14 lg:py-20">
          <div>
            <h2 id="judul-langkah" className="text-4xl sm:text-5xl">Lima langkah memulai</h2>
            <p className="mt-4 text-lg text-perak">
              Kami membantu Anda belajar dan membuat proyek, tetapi tidak menjanjikan pekerjaan atau penghasilan tertentu.
            </p>
          </div>
          <ol>
            {langkahKarier.map((l, i) => (
              <li key={l.judul} className="grid grid-cols-[2.5rem_1fr] border-t border-white/40 py-5">
                <span aria-hidden className="font-judul text-2xl font-bold text-terang">{i + 1}</span>
                <div><h3 className="text-xl">{l.judul}</h3><p className="mt-1 text-lg text-white/85">{l.isi}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <PeluangMagang />
      <Ajakan />
    </>
  );
}
