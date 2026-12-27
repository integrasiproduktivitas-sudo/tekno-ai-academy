import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { KarierAlumni } from "@/components/alumni/karier-alumni";
import { Potret } from "@/components/alumni/potret";
import { daftarAlumni } from "@/data/alumni";
import type { SlugProgram } from "@/data/program";

/** Empat alumni program ini, ditambah peserta yang masih belajar. Tidak tampil bila programnya belum punya alumni. */
export function AlumniProgram({ slug }: { slug: SlugProgram }) {
  const semua = daftarAlumni.filter((a) => a.program === slug);
  if (semua.length === 0) return null;
  const peserta = semua.filter((a) => a.masihPeserta);
  const tampil = semua
    .filter((a) => !a.masihPeserta)
    .sort((a, b) => Number(Boolean(b.karier)) - Number(Boolean(a.karier)))
    .slice(0, 4)
    .concat(peserta);

  return (
    <section aria-labelledby="judul-alumni-program" className="wadah pt-16 lg:pt-24">
      <h2 id="judul-alumni-program" className="text-4xl sm:text-5xl">{peserta.length > 0 ? "Alumni dan peserta di bidang ini" : "Alumni di bidang ini"}</h2>
      <ul className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:mt-10">
        {tampil.map((a) => (
          <li key={a.id} className="grid grid-cols-[6.5rem_1fr] gap-x-5 sm:grid-cols-[8rem_1fr]">
            <Potret alumni={a} className="self-start" />
            <div>
              <h3 className="text-xl leading-snug">{a.nama}</h3>
              {a.kampus && <p className="text-muted-foreground">{a.kampus}</p>}
              {a.programAsal && <p className="text-muted-foreground">Program {a.programAsal}</p>}
              <p className="mt-2">{a.proyek}</p>
              <KarierAlumni alumni={a} />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-muted-foreground">Perjalanan karier tiap orang berbeda. Program ini tidak menjanjikan pekerjaan.</p>
      <Link href={`/alumni?program=${slug}`} className="mt-1 inline-flex min-h-11 items-center gap-1.5 font-semibold text-biru underline-offset-4 hover:underline">
        Lihat semua alumni program ini <ArrowRight aria-hidden className="size-4" />
      </Link>
    </section>
  );
}
