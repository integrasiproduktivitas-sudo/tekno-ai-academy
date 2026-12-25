import Image from "next/image";
import fotoKelas from "../../../public/foto/kelas-proyek.jpg";

const langkah = [
  { judul: "Ceritakan kebutuhan Anda", isi: "Lewat konsultasi gratis, kami bantu memilih program yang sesuai dengan pekerjaan Anda." },
  { judul: "Pelajari dasarnya", isi: "Materi dimulai dari nol dan dijelaskan dengan bahasa yang mudah diikuti." },
  { judul: "Kerjakan proyek", isi: "Anda langsung praktik dengan studi kasus dari kantor, usaha, atau industri." },
  { judul: "Perbaiki bersama mentor", isi: "Mentor mendampingi saat Anda buntu dan memberi masukan pada hasil kerja." },
];

export function CaraBelajar() {
  return (
    <section aria-labelledby="judul-cara" className="wadah grid gap-10 py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-24">
      <Image
        src={fotoKelas}
        alt="Peserta duduk mengelilingi meja panjang dan bekerja dengan laptop"
        sizes="(min-width: 1152px) 510px, (min-width: 1024px) 45vw, 100vw"
        className="aspect-[4/3] w-full object-cover object-bottom lg:aspect-auto lg:h-full"
      />
      <div>
        <h2 id="judul-cara" className="text-4xl sm:text-5xl">Belajar sambil mengerjakan</h2>
        <ol className="mt-8">
          {langkah.map((l, i) => (
            <li key={l.judul} className="grid grid-cols-[2.5rem_1fr] gap-3 border-t py-5">
              <span aria-hidden className="font-judul text-2xl leading-7 font-extrabold text-biru">{i + 1}</span>
              <div>
                <h3 className="text-xl">{l.judul}</h3>
                <p className="mt-1 text-muted-foreground">{l.isi}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
