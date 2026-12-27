import Image, { type StaticImageData } from "next/image";
import fotoMeja from "../../../public/foto/pameran-meja.jpg";
import fotoSensor from "../../../public/foto/pameran-sensor.jpg";
import fotoStan from "../../../public/foto/pameran-stan.jpg";
import fotoTim from "../../../public/foto/pameran-tim.jpg";
import { cn } from "@/lib/utils";

const foto: { src: StaticImageData; alt: string; keterangan: string; kotak: string; ukuran: string }[] = [
  {
    src: fotoTim,
    alt: "Tiga orang membawa ransel berjalan di aula pameran, terlihat dari belakang",
    keterangan: "Berkeliling melihat teknologi industri",
    kotak: "col-span-2 lg:col-span-1",
    ukuran: "(min-width: 1024px) 510px, 100vw",
  },
  {
    src: fotoSensor,
    alt: "Dua orang melihat demo sensor keamanan mesin dengan layar pemantau",
    keterangan: "Melihat demo sensor mesin",
    kotak: "",
    ukuran: "(min-width: 1024px) 260px, 50vw",
  },
  {
    src: fotoMeja,
    alt: "Meja stan Link Productive dengan brosur dan layar yang menampilkan portofolio website",
    keterangan: "Portofolio website di layar stan",
    kotak: "",
    ukuran: "(min-width: 1024px) 260px, 50vw",
  },
];

/* Sumber: linkproductive.com/kabar-2026 dan kartu peserta pameran. */
export function Pameran() {
  return (
    <section aria-labelledby="judul-pameran" className="atas-navy bg-tinta text-white">
      <div className="wadah py-16 lg:py-24">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
          <div>
            <h2 id="judul-pameran" className="text-4xl sm:text-5xl">Ikut pameran industri di JIExpo Kemayoran</h2>
            <p className="mt-5 text-lg text-perak">
              Pada 2–5 Desember 2026, Link Productive membuka stan di Manufacturing Indonesia Series dan memamerkan
              sistem AI dan IoT untuk industri.
            </p>
            <p className="mt-4 text-lg text-perak">
              Ridwan, Kevin, Dzaka, dan Fachry dari program Website dan IoT ikut dalam tim. Mereka melihat langsung
              teknologi yang dipakai pabrik.
            </p>
          </div>
          <Image
            src={fotoStan}
            alt="Stan Link Productive di Manufacturing Indonesia Series 2026"
            sizes="(min-width: 1024px) 580px, 100vw"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-5 lg:mt-10 lg:grid-cols-[2fr_1fr_1fr] lg:gap-x-5">
          {foto.map((f) => (
            <li key={f.keterangan} className={cn(f.kotak)}>
              <figure>
                <Image src={f.src} alt={f.alt} sizes={f.ukuran} className="h-56 w-full object-cover object-[62%_50%] sm:h-72" />
                <figcaption className="mt-2 text-perak">{f.keterangan}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
