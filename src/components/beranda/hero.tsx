import Image, { type StaticImageData } from "next/image";
import fotoIot from "../../../public/foto/beranda-iot.jpg";
import fotoLaptop from "../../../public/foto/beranda-laptop.jpg";
import fotoPraktik from "../../../public/foto/beranda-praktik.jpg";
import { Potret } from "@/components/alumni/potret";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { Button } from "@/components/ui/button";
import { situs } from "@/config/site";
import { daftarAlumni } from "@/data/alumni";
import { cn } from "@/lib/utils";

/** Foto kolase: `kotak` mengatur letaknya di kisi 12 kolom x 4 baris. */
const fotoKelas: { src: StaticImageData; alt: string; kotak: string; posisi: string; utama?: boolean }[] = [
  { src: fotoPraktik, alt: "Peserta bekerja dengan laptop masing-masing di satu meja kelas", kotak: "col-start-1 col-span-9 row-start-1 row-span-2", posisi: "object-[50%_82%]", utama: true },
  { src: fotoIot, alt: "Tangan merakit layar kecil dan kabel untuk perangkat IoT", kotak: "col-start-4 col-span-4 row-start-3 row-span-2", posisi: "object-center" },
  { src: fotoLaptop, alt: "Peserta berlatih dengan laptop mengelilingi meja", kotak: "col-start-8 col-span-5 row-start-3 row-span-2", posisi: "object-[62%_50%]" },
];

const potret = [
  { id: "hervi-nur-rahmandien", kotak: "col-start-10 col-span-3 row-start-1" },
  { id: "vania-talitha-veda", kotak: "col-start-10 col-span-3 row-start-2" },
  { id: "wita-astika-noveza", kotak: "col-start-1 col-span-3 row-start-3" },
  { id: "muhammad-fajrul-khaq", kotak: "col-start-1 col-span-3 row-start-4" },
];

export function Hero() {
  return (
    <section className="atas-navy bg-tinta text-white">
      <div className="wadah grid items-center gap-8 pt-8 pb-10 lg:grid-cols-[1fr_1.12fr] lg:gap-12 lg:py-14">
        <div>
          <h1 className="text-[2.6rem] leading-[1.08] font-extrabold sm:text-6xl">
            Belajar coding dan AI dari nol, lewat{" "}
            <span className="text-terang">proyek nyata</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-perak">
            Untuk karyawan, pemilik usaha, mahasiswa, dan tim pabrik. Anda berlatih dengan pekerjaan
            sungguhan, didampingi mentor.
          </p>
          <p className="mt-5 text-lg font-semibold">
            {situs.nama} by{" "}
            <a href={situs.induk.url} target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-terang underline underline-offset-4">
              {situs.induk.nama}
            </a>
          </p>
          <div className="mt-7 hidden flex-wrap gap-3 lg:flex">
            <TombolWhatsApp gratis>Ikut pelatihan gratis</TombolWhatsApp>
            <Button asChild variant="outline" size="xl" className="border-perak bg-transparent hover:bg-white/10 hover:text-white">
              <a href="#cari-program">Cari program yang cocok</a>
            </Button>
          </div>
          <p className="mt-2 text-perak lg:mt-3">Pelatihan gratis: tempat terbatas setiap minggu.</p>
        </div>
        <div className="grid aspect-square grid-cols-12 grid-rows-4 gap-1.5 sm:gap-2">
          {fotoKelas.map((f) => (
            <div key={f.alt} className={cn("relative overflow-hidden", f.kotak)}>
              <Image
                src={f.src}
                alt={f.alt}
                fill
                preload={f.utama}
                fetchPriority={f.utama ? "high" : undefined}
                loading={f.utama ? undefined : "eager"}
                sizes={f.utama ? "(min-width: 1024px) 410px, 75vw" : "(min-width: 1024px) 270px, 50vw"}
                className={cn("object-cover", f.posisi)}
              />
            </div>
          ))}
          {potret.map(({ id, kotak }) => {
            const alumni = daftarAlumni.find((a) => a.id === id);
            return alumni && (
              <Potret key={id} alumni={alumni} className={cn("aspect-auto", kotak)} />
            );
          })}
        </div>
      </div>
    </section>
  );
}
