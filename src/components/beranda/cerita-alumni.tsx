import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { daftarAlumni } from "@/data/alumni";
import { cn } from "@/lib/utils";

export function CeritaAlumni() {
  const cerita = daftarAlumni.filter((a) => a.tampilDiBeranda);
  return (
    <section aria-labelledby="judul-alumni" className="bg-kabut">
      <div className="wadah py-16 lg:py-24">
        <div className="max-w-2xl">
          <h2 id="judul-alumni" className="text-4xl sm:text-5xl">Proyek yang dikerjakan alumni</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Mereka mendampingi usaha kecil sebagai mitra proyek. Nama alumni kami tampilkan setelah mendapat izin.
          </p>
        </div>
        <div className="mt-10 grid gap-x-14 lg:grid-cols-[1.25fr_1fr]">
          {cerita.map((a, i) => (
            <article
              key={a.id}
              className={cn("border-t-2 border-biru py-7", i === 0 && "lg:row-span-2 lg:pr-6")}
            >
              {a.foto && (
                <Image src={a.foto} alt={a.nama ? `Foto ${a.nama}` : ""} width={72} height={72} className="mb-4 size-18 rounded-full object-cover" />
              )}
              <h3 className={cn(i === 0 ? "text-3xl sm:text-4xl" : "text-2xl")}>{a.judul}</h3>
              <p className={cn("mt-3", i === 0 && "text-lg")}>{a.cerita}</p>
              <p className="mt-4 text-muted-foreground">
                {a.nama ?? "Alumni"}, program {a.programAsal}
                {a.tempatKerja && `, kini di ${a.tempatKerja}`}
              </p>
            </article>
          ))}
        </div>
        <Link href="/alumni" className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-biru underline-offset-4 hover:underline">
          Baca cerita lainnya <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </section>
  );
}
