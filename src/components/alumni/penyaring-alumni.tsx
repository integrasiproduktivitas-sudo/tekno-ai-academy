"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import type { CeritaAlumni } from "@/data/alumni";
import { ubahSaringan } from "@/lib/saringan";

type Kelompok = { slug: string; nama: string; cerita: CeritaAlumni[] };

export function PenyaringAlumni({ kelompok }: { kelompok: Kelompok[] }) {
  return <TampilanAlumni kelompok={kelompok} pilihan={useSearchParams().get("program") ?? ""} />;
}

export function TampilanAlumni({ kelompok, pilihan = "" }: { kelompok: Kelompok[]; pilihan?: string }) {
  const dipilih = kelompok.some((k) => k.slug === pilihan) ? pilihan : "";
  const tampil = kelompok.filter((k) => !dipilih || k.slug === dipilih);
  const jumlah = tampil.reduce((n, k) => n + k.cerita.length, 0);

  return (
    <>
      <fieldset className="atas-navy bg-tinta text-white">
        <legend className="sr-only">Saring cerita menurut program</legend>
        <div className="wadah py-7">
          <p aria-hidden className="font-semibold">Program</p>
          <div className="mt-2 flex flex-wrap gap-2.5">
            {[{ slug: "", nama: "Semua program" }, ...kelompok].map((k) => (
              <label
                key={k.slug}
                className="inline-flex min-h-12 cursor-pointer items-center rounded-md border border-perak/70 px-4 py-2 font-medium hover:bg-white/10 has-checked:border-terang has-checked:bg-terang hover:has-checked:bg-terang has-checked:text-tinta has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-terang"
              >
                <input
                  type="radio"
                  name="program"
                  checked={dipilih === k.slug}
                  onChange={() => ubahSaringan("program", k.slug)}
                  className="sr-only"
                />
                {k.nama}
              </label>
            ))}
          </div>
        </div>
      </fieldset>

      <div className="wadah pt-10 pb-16 lg:pb-24">
        <p role="status" className="text-lg text-muted-foreground">
          {jumlah > 0 ? `${jumlah} cerita proyek` : "Belum ada cerita untuk program ini"}
        </p>
        {tampil.map((k) => (
          <section key={k.slug} aria-labelledby={`alumni-${k.slug}`} className="mt-6 grid gap-6 border-t-2 border-tinta pt-8 pb-10 lg:grid-cols-[1fr_1.9fr] lg:gap-14 lg:pb-14">
            <div>
              <h2 id={`alumni-${k.slug}`} className="text-3xl text-biru">{k.nama}</h2>
              <Link href={`/program/${k.slug}`} className="mt-1 inline-flex min-h-11 items-center font-medium text-biru underline underline-offset-4">
                Lihat program<span className="sr-only"> {k.nama}</span>
              </Link>
            </div>
            {k.cerita.length > 0 ? (
              <div className="grid gap-x-10 sm:grid-cols-2">
                {k.cerita.map((a) => (
                  <article key={a.id} className="border-b py-6 first:pt-0 sm:nth-2:pt-0">
                    {a.foto && (
                      <Image src={a.foto} alt={a.nama ? `Foto ${a.nama}` : ""} width={72} height={72} className="mb-4 size-18 rounded-full object-cover" />
                    )}
                    <h3 className="text-2xl">{a.judul}</h3>
                    <p className="mt-2">{a.cerita}</p>
                    <p className="mt-3 text-muted-foreground">
                      {a.nama ?? "Alumni"}, program {a.programAsal}
                      {a.tempatKerja && `, kini di ${a.tempatKerja}`}
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <div>
                <p className="text-xl font-medium">Cerita alumni program ini segera hadir.</p>
                <p className="mt-2 text-muted-foreground">Sementara itu, tanyakan langsung contoh proyek yang dikerjakan di kelas.</p>
                <TombolWhatsApp program={k.nama} variant="outline" size="default" className="mt-5 h-11 border-biru text-biru">
                  Tanya program ini
                </TombolWhatsApp>
              </div>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
