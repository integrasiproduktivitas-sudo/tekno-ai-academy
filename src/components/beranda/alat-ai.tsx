import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { kelompokAlat, logoAlat } from "@/data/alat-ai";
import { cn } from "@/lib/utils";

export function AlatAi() {
  return (
    <section aria-labelledby="judul-alat" className="wadah py-16 lg:py-24">
      <h2 id="judul-alat" className="max-w-3xl text-4xl sm:text-5xl">Kenali alat AI untuk pekerjaan Anda</h2>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Tiap alat punya kelebihan sendiri. Mulai dari yang paling dekat dengan pekerjaan Anda.</p>
      <ul className="mt-8">
        {kelompokAlat.map((k) => (
          <li key={k.guna} className="grid gap-5 border-t py-6 lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-14">
            <h3 className="text-xl sm:text-2xl">
              <Link href={`/panduan-ai#${k.tugas}`} className="group inline-flex min-h-11 items-center gap-2 hover:text-biru">
                {k.guna} <ArrowRight aria-hidden className="size-5 shrink-0 text-biru" />
              </Link>
            </h3>
            <ul className={cn("grid gap-x-1 gap-y-5 sm:grid-cols-4 sm:gap-x-3", k.alat.length > 3 ? "grid-cols-4" : "grid-cols-3")}>
              {k.alat.map((nama) => (
                <li key={nama} className="flex flex-col items-center gap-2 text-center">
                  <Image src={logoAlat(nama)!} alt="" width={48} height={48} unoptimized className="size-12" />
                  <span className="font-medium">{nama}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="border-t pt-4 text-sm text-muted-foreground">
        Logo adalah milik perusahaan masing-masing dan bukan tanda kerja sama. Alat yang dipakai di kelas bisa berbeda.
      </p>
    </section>
  );
}
