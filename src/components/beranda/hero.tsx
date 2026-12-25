import Image from "next/image";
import fotoHero from "../../../public/foto/praktik-di-kelas.jpg";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";

export function Hero() {
  return (
    <section className="atas-navy bg-tinta text-white">
      <div className="wadah grid items-end gap-8 pt-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pt-14">
      <div className="lg:pb-16">
        <h1 className="text-[2.6rem] leading-[1.08] font-extrabold sm:text-6xl lg:text-7xl">
          Belajar coding dan AI dari nol, lewat{" "}
          <span className="text-terang">proyek nyata</span>
        </h1>
        <p className="mt-5 max-w-lg text-lg text-perak">
          Untuk karyawan, pemilik usaha, mahasiswa, dan tim pabrik. Anda berlatih dengan pekerjaan
          sungguhan, didampingi mentor.
        </p>
        <TombolWhatsApp className="mt-7 hidden lg:inline-flex" />
      </div>
      <Image
        src={fotoHero}
        alt="Peserta bekerja dengan laptop masing-masing di satu meja kelas Link Productive"
        preload
        fetchPriority="high"
        sizes="(min-width: 1152px) 500px, (min-width: 1024px) 44vw, 100vw"
        className="aspect-[4/3] w-full object-cover object-bottom lg:aspect-[5/6]"
      />
      </div>
    </section>
  );
}
