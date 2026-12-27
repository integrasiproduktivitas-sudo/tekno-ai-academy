import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { KarierAlumni } from "@/components/alumni/karier-alumni";
import { LogoTempat } from "@/components/alumni/logo-tempat";
import { Potret } from "@/components/alumni/potret";
import { daftarAlumni } from "@/data/alumni";
import { tempatBekerja } from "@/data/tempat-kerja";

export function CeritaAlumni() {
  const utama = daftarAlumni.filter((a) => a.tampilDiBeranda);
  const lainnya = daftarAlumni.filter((a) => !a.tampilDiBeranda);
  return (
    <section aria-labelledby="judul-alumni" className="bg-kabut">
      <div className="wadah py-16 lg:py-24">
        <div className="max-w-2xl">
          <h2 id="judul-alumni" className="text-4xl sm:text-5xl">Kenalan dengan alumni kami</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Mereka belajar sambil mendampingi usaha kecil sebagai mitra proyek.
          </p>
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {utama.map((a) => (
            <article key={a.id} className="grid grid-cols-[7rem_1fr] gap-x-5 md:block">
              <Potret alumni={a} sizes="(min-width: 768px) 340px, 112px" className="self-start md:aspect-square" />
              <div className="md:mt-5">
                <h3 className="text-2xl">{a.nama}</h3>
                <p className="text-muted-foreground">{a.kampus}</p>
                <p className="mt-3">{a.proyek}</p>
                <KarierAlumni alumni={a} />
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12">
          <h3 className="text-2xl">Tempat alumni kami berkarier</h3>
          <div className="mt-5"><LogoTempat daftar={tempatBekerja} /></div>
        </div>
        <ul className="mt-12 grid grid-cols-5 gap-1.5 sm:grid-cols-9 sm:gap-2">
          {lainnya.map((a) => (
            <li key={a.id}><Potret alumni={a} sizes="(min-width: 1024px) 116px, (min-width: 640px) 11vw, 19vw" /></li>
          ))}
          <li className="col-span-3 sm:hidden">
            <Link href="/alumni" className="flex h-full items-center justify-center gap-1.5 bg-biru px-3 text-center font-semibold text-white">
              Lihat semua alumni <ArrowRight aria-hidden className="size-4 shrink-0" />
            </Link>
          </li>
        </ul>
        <Link href="/alumni" className="mt-6 hidden min-h-11 items-center gap-1.5 font-semibold text-biru underline-offset-4 hover:underline sm:inline-flex">
          Lihat semua alumni dan proyeknya <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </section>
  );
}
