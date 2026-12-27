"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { Button } from "@/components/ui/button";
import { caraBelajar, daftarProfesi, daftarTujuan, sarankanProgram } from "@/data/profesi";
import { ambilProgram } from "@/data/program";
import { pesanKuis } from "@/lib/whatsapp";

const pertanyaan = [
  { tanya: "Apa pekerjaan Anda?", pilihan: daftarProfesi },
  { tanya: "Apa yang paling ingin Anda capai?", pilihan: daftarTujuan },
  { tanya: "Anda lebih suka belajar bagaimana?", pilihan: caraBelajar },
];

export function CariProgram() {
  /** Id jawaban, berurutan sesuai `pertanyaan`. Panjangnya menentukan langkah. */
  const [jawaban, setJawaban] = useState<string[]>([]);
  const judul = useRef<HTMLHeadingElement>(null);
  const sudahMulai = useRef(false);

  // Fokus pindah ke pertanyaan baru, supaya pembaca layar langsung membacanya.
  useEffect(() => {
    if (sudahMulai.current) judul.current?.focus();
  }, [jawaban]);

  const ubah = (baru: string[]) => {
    sudahMulai.current = true;
    setJawaban(baru);
  };

  const langkah = pertanyaan[jawaban.length];

  return (
    <section id="cari-program" aria-labelledby="judul-cari" className="atas-biru bg-biru text-white">
      <div className="wadah grid gap-8 py-12 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-14 lg:py-16">
        <div>
          <h2 id="judul-cari" className="text-4xl sm:text-5xl">Program mana yang cocok untuk Anda?</h2>
          <p className="mt-4 text-lg">Jawab tiga pertanyaan singkat. Hasilnya langsung tampil, tanpa mengisi data pribadi.</p>
        </div>

        <div className="atas-putih flex min-h-[23rem] min-w-0 flex-col bg-white p-5 text-tinta sm:p-8">
          {langkah ? (
            <>
              <p className="text-muted-foreground">Pertanyaan {jawaban.length + 1} dari {pertanyaan.length}</p>
              <h3 ref={judul} id="judul-pertanyaan" tabIndex={-1} className="mt-1 text-2xl outline-none sm:text-3xl">{langkah.tanya}</h3>
              <div role="group" aria-labelledby="judul-pertanyaan" className="mt-5 flex flex-wrap gap-2.5">
                {langkah.pilihan.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => ubah([...jawaban, p.id])}
                    className="min-h-11 cursor-pointer rounded-md border border-biru px-4 py-2 text-left font-medium text-biru-tua hover:bg-biru hover:text-white"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              {jawaban.length > 0 ? (
                <Button variant="ghost" onClick={() => ubah(jawaban.slice(0, -1))} className="mt-auto -ml-3 h-11 self-start text-base text-biru">
                  <ArrowLeft aria-hidden /> Kembali
                </Button>
              ) : (
                <p className="mt-auto pt-5 text-muted-foreground">Tidak ada di daftar? Pilih yang paling mendekati.</p>
              )}
            </>
          ) : (
            <Hasil jawaban={jawaban} judul={judul} ulangi={() => ubah([])} />
          )}
        </div>
      </div>
    </section>
  );
}

type PropsHasil = { jawaban: string[]; judul: React.Ref<HTMLHeadingElement>; ulangi: () => void };

function Hasil({ jawaban, judul, ulangi }: PropsHasil) {
  const profesi = daftarProfesi.find((p) => p.id === jawaban[0])!;
  const tujuan = daftarTujuan.find((t) => t.id === jawaban[1])!;
  const cara = caraBelajar.find((c) => c.id === jawaban[2])!;
  const saran = sarankanProgram(profesi, tujuan);
  const program = ambilProgram(saran.utama)!;
  const lain = saran.alternatif && ambilProgram(saran.alternatif);

  return (
    <>
      <p className="text-muted-foreground">Program yang kami sarankan</p>
      <h3 ref={judul} tabIndex={-1} className="mt-1 text-2xl text-biru outline-none sm:text-3xl">{program.nama}</h3>
      <p className="mt-3 text-lg">
        {saran.utama === profesi.utama ? `Anda bisa berlatih ${profesi.latihan}.` : program.janji}
      </p>
      <p className="mt-3 text-muted-foreground">
        Jawaban Anda: {[profesi, tujuan, cara].map((j) => j.label).join(" / ")}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
        <TombolWhatsApp
          pesan={pesanKuis({ profesi: profesi.label, tujuan: tujuan.label, cara: cara.label, program: program.nama })}
        >
          Kirim hasil ini
        </TombolWhatsApp>
        <Link href={`/program/${program.slug}`} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-biru underline-offset-4 hover:underline">
          Lihat detail <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 pt-4">
        {lain && (
          <p className="text-muted-foreground">
            Pilihan lain:{" "}
            <Link href={`/program/${lain.slug}`} className="inline-block py-1 font-medium text-biru underline underline-offset-4">{lain.nama}</Link>
          </p>
        )}
        <Button variant="ghost" onClick={ulangi} className="-ml-3 h-11 text-base text-biru">Ulangi dari awal</Button>
      </div>
    </>
  );
}
