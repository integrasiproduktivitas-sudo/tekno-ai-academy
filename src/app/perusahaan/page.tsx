import { ArrowDown } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import foto from "../../../public/foto/diskusi-tim.jpg";
import { BagianFaq } from "@/components/beranda/faq";
import { FormPenawaran } from "@/components/perusahaan/form-penawaran";
import { Button } from "@/components/ui/button";
import { domainSitus } from "@/config/site";
import { faqPerusahaan, kebutuhanTim } from "@/data/perusahaan";
import { ambilProgram, daftarProgram } from "@/data/program";

export const metadata: Metadata = {
  title: "Pelatihan AI dan coding untuk perusahaan",
  description:
    "Pelatihan AI dan website untuk tim kantor, produksi, dan pemasaran. Isi form untuk meminta penawaran lewat WhatsApp.",
  alternates: domainSitus ? { canonical: "/perusahaan" } : undefined,
};

export default function HalamanPerusahaan() {
  return (
    <>
      <div className="wadah grid items-end gap-8 pt-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pt-14">
        <div className="lg:pb-14">
          <h1 className="text-[2.6rem] leading-[1.08] font-extrabold sm:text-6xl">Latih tim Anda dengan pekerjaan mereka sendiri</h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Pelatihan AI dan website untuk tim kantor, pabrik, dan pemasaran. Ceritakan pekerjaan yang paling menyita
            waktu, lalu kita tentukan programnya.
          </p>
          <Button asChild variant="cta" size="xl" className="mt-7">
            <a href="#penawaran">Minta penawaran <ArrowDown aria-hidden /></a>
          </Button>
        </div>
        <Image
          src={foto}
          alt="Peserta berdiskusi di sekeliling meja dengan laptop terbuka"
          preload
          fetchPriority="high"
          sizes="(min-width: 1152px) 500px, (min-width: 1024px) 44vw, 100vw"
          className="aspect-[6/5] w-full object-cover"
        />
      </div>

      <section aria-labelledby="judul-tim" className="atas-navy bg-tinta text-white">
        <div className="wadah grid gap-8 py-14 lg:grid-cols-[1fr_1.7fr] lg:gap-14 lg:py-20">
          <h2 id="judul-tim" className="text-4xl sm:text-5xl">Siapa yang ingin dilatih?</h2>
          <ul>
            {kebutuhanTim.map((k) => (
              <li key={k.program} className="border-t border-white/40 py-5">
                <h3 className="text-xl sm:text-2xl">{k.bagian}</h3>
                <p className="mt-1 text-white/85">{k.isi}</p>
                <Link href={`/program/${k.program}`} className="mt-1 inline-flex min-h-11 items-center font-medium underline underline-offset-4">
                  {ambilProgram(k.program)!.nama}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="penawaran" aria-labelledby="judul-form" className="bg-kabut">
        <div className="wadah grid gap-10 py-16 lg:grid-cols-[1fr_1.7fr] lg:gap-14 lg:py-24">
          <div>
            <h2 id="judul-form" className="text-4xl sm:text-5xl">Minta penawaran</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Semua kolom wajib diisi, kecuali yang bertanda opsional. Perkiraan saja sudah cukup.
            </p>
          </div>
          <FormPenawaran program={daftarProgram.map((p) => p.nama)} />
        </div>
      </section>

      <BagianFaq daftar={faqPerusahaan} />
    </>
  );
}
