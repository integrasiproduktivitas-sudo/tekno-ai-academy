import Image from "next/image";
import foto from "../../public/foto/latihan-mandiri.jpg";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";

export function PelatihanGratis() {
  return (
    <section aria-labelledby="judul-gratis" className="atas-biru bg-biru text-white">
      <div className="wadah grid items-stretch gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div className="pt-14 lg:py-20">
          <h2 id="judul-gratis" className="text-4xl sm:text-5xl">Coba dulu, ikut pelatihan gratis</h2>
          <p className="mt-4 max-w-xl text-lg">
            Rasakan cara belajar berbasis proyek sebelum memilih program. Anda langsung praktik, bukan hanya mendengarkan teori.
          </p>
          <p className="mt-4 max-w-xl text-lg">
            Terbuka untuk mahasiswa, lulusan baru, calon wirausaha, dan siapa pun yang ingin menambah keterampilan.
          </p>
          <p className="mt-4 text-lg font-semibold">Tempat terbatas setiap minggu.</p>
          <TombolWhatsApp gratis className="mt-7">Ikut pelatihan gratis</TombolWhatsApp>
        </div>
        <Image
          src={foto}
          alt="Peserta berlatih dengan laptop di ruang kelas"
          sizes="(min-width: 1152px) 500px, (min-width: 1024px) 44vw, 100vw"
          className="aspect-[4/3] w-full object-cover object-bottom lg:aspect-auto lg:h-full"
        />
      </div>
    </section>
  );
}
