import Image from "next/image";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { situs } from "@/config/site";
import { kelompokEkosistem } from "@/data/ekosistem";

export function PeluangMagang() {
  return (
    <section id="magang" aria-labelledby="judul-magang" className="scroll-mt-20 bg-kabut">
      <div className="wadah py-16 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-14">
          <div>
            <h2 id="judul-magang" className="text-4xl sm:text-5xl">Peluang magang di ekosistem Link Productive</h2>
            <p className="mt-4 max-w-2xl text-lg">
              {situs.nama} bagian dari {situs.induk.nama}. Merek-merek di dalamnya kami siapkan sebagai tempat magang
              peserta nantinya.
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">
              Posisi dan jadwalnya belum diumumkan, dan ikut kelas tidak otomatis berarti diterima magang.
            </p>
            <TombolWhatsApp
              className="mt-4 w-full sm:w-auto"
              pesan={`Halo ${situs.nama}, saya ingin bertanya tentang peluang magang di ekosistem ${situs.induk.nama}.`}
            >
              Tanya peluang magang
            </TombolWhatsApp>
          </div>
        </div>
        {kelompokEkosistem.map((k) => (
          <div key={k.judul} className="mt-12">
            <h3 className="text-2xl">{k.judul}</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
              {k.merek.map((m) => (
                <li key={m.id}>
                  <Image
                    src={`/logo/ekosistem/${m.id}.webp`}
                    alt=""
                    width={480}
                    height={204}
                    sizes="(min-width: 1024px) 260px, (min-width: 640px) 31vw, 46vw"
                    className="w-full bg-white"
                  />
                  <p className="mt-2.5 leading-snug font-semibold">{m.nama}</p>
                  <p className="text-muted-foreground">{m.bidang}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
