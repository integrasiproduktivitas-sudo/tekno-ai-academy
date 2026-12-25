import Image from "next/image";
import fotoRuang from "../../../public/foto/ruang-praktik.jpg";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";

export function Ajakan({ program }: { program?: string }) {
  return (
    <section aria-labelledby="judul-ajakan" className="grid atas-biru bg-biru text-white lg:grid-cols-2">
      <div className="px-5 py-14 sm:px-8 lg:ml-auto lg:max-w-[36rem] lg:self-center lg:py-20 lg:pr-14">
        <h2 id="judul-ajakan" className="text-4xl sm:text-5xl">{program ? "Masih ada pertanyaan?" : "Belum yakin mulai dari mana?"}</h2>
        <p className="mt-4 text-lg">Ceritakan pekerjaan Anda dan hal yang ingin dibereskan.{" "}
          {program ? "Kami bantu cek apakah program ini cocok, gratis." : "Kami bantu pilihkan programnya, gratis."}</p>
        <TombolWhatsApp program={program} className="mt-7">Mulai konsultasi gratis</TombolWhatsApp>
      </div>
      <Image
        src={fotoRuang}
        alt="Peserta bekerja dengan laptop di ruang praktik"
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="h-64 w-full object-cover sm:h-80 lg:h-full lg:min-h-96"
      />
    </section>
  );
}
