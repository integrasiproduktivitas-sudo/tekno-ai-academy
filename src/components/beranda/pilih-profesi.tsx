"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { daftarProfesi } from "@/data/profesi";
import { ambilProgram } from "@/data/program";

export function PilihProfesi() {
  const [id, setId] = useState<string>();
  const hasil = useRef<HTMLDivElement>(null);

  const profesi = daftarProfesi.find((p) => p.id === id);
  const program = profesi && ambilProgram(profesi.utama);
  const alternatif = profesi?.alternatif && ambilProgram(profesi.alternatif);

  return (
    <section id="pilih-profesi" className="atas-biru bg-biru text-white">
      <div className="wadah grid gap-8 py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:py-16">
        <fieldset className="min-w-0">
          <legend className="font-judul text-3xl font-bold tracking-tight sm:text-4xl">Apa pekerjaan Anda?</legend>
          <p className="mt-2 text-lg">Pilih satu, kami tunjukkan program yang cocok.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {daftarProfesi.map((p) => (
              <label
                key={p.id}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-md border border-white/60 px-4 font-medium hover:bg-biru-tua has-checked:border-white has-checked:bg-white hover:has-checked:bg-white has-checked:text-tinta has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-white"
              >
                <input
                  type="radio"
                  name="profesi"
                  value={p.id}
                  checked={id === p.id}
                  onChange={() => {
                    setId(p.id);
                    requestAnimationFrame(() => hasil.current?.scrollIntoView({ block: "nearest" }));
                  }}
                  className="sr-only"
                />
                {p.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div
          ref={hasil}
          aria-live="polite"
          className="flex min-h-80 min-w-0 scroll-mb-24 flex-col justify-center atas-putih bg-white p-5 text-tinta sm:p-8"
        >
          {profesi && program ? (
            <>
              <p className="text-muted-foreground">Cocok untuk {profesi.label}</p>
              <p className="mt-1 font-judul text-2xl font-bold tracking-tight text-balance text-biru sm:text-3xl">
                {program.nama}
              </p>
              <p className="mt-3 text-lg">Anda bisa berlatih {profesi.latihan}.</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                <TombolWhatsApp program={program.nama} profesi={profesi.label}>Tanya program ini</TombolWhatsApp>
                <Link href={`/program/${program.slug}`} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-biru underline-offset-4 hover:underline">
                  Lihat detail <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
              {alternatif && (
                <p className="mt-4 border-t pt-4 text-muted-foreground">
                  Pilihan lain:{" "}
                  <Link href={`/program/${alternatif.slug}`} className="inline-block py-1 font-medium text-biru underline underline-offset-4">
                    {alternatif.nama}
                  </Link>
                </p>
              )}
            </>
          ) : (
            <>
              <p className="font-judul text-2xl font-bold tracking-tight">Program Anda muncul di sini</p>
              <p className="mt-2 text-lg text-muted-foreground">
                Pekerjaan Anda tidak ada di daftar? Ceritakan saja, kami bantu pilihkan.
              </p>
              <TombolWhatsApp variant="outline" className="mt-6 self-start border-biru text-biru">Ceritakan kebutuhan Anda</TombolWhatsApp>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
