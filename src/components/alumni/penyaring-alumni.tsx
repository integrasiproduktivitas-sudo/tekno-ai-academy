"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { KarierAlumni } from "@/components/alumni/karier-alumni";
import { Potret } from "@/components/alumni/potret";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import type { Alumni } from "@/data/alumni";
import { ubahSaringan } from "@/lib/saringan";

type Kelompok = { slug: string; nama: string; cerita: Alumni[] };

export function PenyaringAlumni({ kelompok }: { kelompok: Kelompok[] }) {
  return <TampilanAlumni kelompok={kelompok} pilihan={useSearchParams().get("program") ?? ""} />;
}

export function TampilanAlumni({ kelompok, pilihan = "" }: { kelompok: Kelompok[]; pilihan?: string }) {
  const dipilih = kelompok.some((k) => k.slug === pilihan) ? pilihan : "";
  const tampil = kelompok.filter((k) => !dipilih || k.slug === dipilih);
  const jumlah = tampil.reduce((n, k) => n + k.cerita.length, 0);
  const adaPeserta = tampil.some((k) => k.cerita.some((a) => a.masihPeserta));

  return (
    <>
      <fieldset className="atas-navy bg-tinta text-white">
        <legend className="sr-only">Saring alumni menurut program</legend>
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
          {jumlah > 0 ? `${jumlah} alumni${adaPeserta ? " dan peserta" : ""}` : "Belum ada alumni dari program ini"}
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
              <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
                {k.cerita.map((a) => (
                  <article key={a.id} className="grid grid-cols-[6.5rem_1fr] gap-x-5">
                    <Potret alumni={a} className="self-start" />
                    <div>
                      <h3 className="text-xl leading-snug">{a.nama}</h3>
                      {a.kampus && <p className="text-muted-foreground">{a.kampus}</p>}
                      {a.programAsal && <p className="text-muted-foreground">Program {a.programAsal}</p>}
                      <p className="mt-2">{a.proyek}</p>
                      <KarierAlumni alumni={a} />
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div>
                <p className="text-xl font-medium">Belum ada cerita alumni dari program ini.</p>
                <p className="mt-2 text-muted-foreground">Tanyakan langsung contoh proyek yang dikerjakan di kelas.</p>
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
