"use client";

import { useSearchParams } from "next/navigation";
import { ubahSaringan } from "@/lib/saringan";
import { DaftarProgram, type RingkasanProgram } from "./daftar-program";

type PilihanProfesi = { id: string; label: string; utama: string; alternatif?: string };
type Props = { program: RingkasanProgram[]; profesi: PilihanProfesi[] };

const pilihanFormat = [
  { id: "", label: "Semua" },
  { id: "online", label: "Online" },
  { id: "offline", label: "Offline" },
];

/** Pilihan disimpan di alamat halaman, jadi hasil saringan bisa dibagikan. */
export function Penyaring(props: Props) {
  const params = useSearchParams();
  return (
    <TampilanPenyaring
      {...props}
      idProfesi={params.get("profesi") ?? ""}
      format={params.get("format") ?? ""}
    />
  );
}

export function TampilanPenyaring({
  program,
  profesi,
  idProfesi = "",
  format = "",
}: Props & { idProfesi?: string; format?: string }) {
  const dipilih = profesi.find((p) => p.id === idProfesi);
  const formatDipilih = pilihanFormat.some((f) => f.id === format) ? format : "";

  const hasil = program
    .filter((p) => !dipilih || p.slug === dipilih.utama || p.slug === dipilih.alternatif)
    .filter((p) => !formatDipilih || p.format.some((f) => f === formatDipilih))
    .sort((a, b) => Number(b.slug === dipilih?.utama) - Number(a.slug === dipilih?.utama));

  return (
    <>
      <div className="atas-navy bg-tinta text-white">
        <div className="wadah flex flex-col gap-6 py-7 md:flex-row md:items-end md:gap-10">
          <div className="md:w-80">
            <label htmlFor="saring-profesi" className="font-semibold">Pekerjaan Anda</label>
            <select
              id="saring-profesi"
              value={dipilih?.id ?? ""}
              onChange={(e) => ubahSaringan("profesi", e.target.value)}
              className="mt-2 h-12 w-full rounded-md border border-white bg-white px-3 text-base text-tinta"
            >
              <option value="">Semua pekerjaan</option>
              {profesi.map((p) => (
                <option key={p.id} value={p.id}>{p.label}</option>
              ))}
            </select>
          </div>
          <fieldset>
            <legend className="font-semibold">Format belajar</legend>
            <div className="mt-2 flex gap-2.5">
              {pilihanFormat.map((f) => (
                <label
                  key={f.id}
                  className="inline-flex h-12 cursor-pointer items-center rounded-md border border-perak/70 px-4 font-medium hover:bg-white/10 has-checked:border-terang has-checked:bg-terang hover:has-checked:bg-terang has-checked:text-tinta has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-terang"
                >
                  <input
                    type="radio"
                    name="format"
                    checked={formatDipilih === f.id}
                    onChange={() => ubahSaringan("format", f.id)}
                    className="sr-only"
                  />
                  {f.label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      <div className="wadah pt-10 pb-16 lg:pb-24">
        <p role="status" className="text-lg text-muted-foreground">
          {hasil.length === 0
            ? "Belum ada program untuk pilihan ini."
            : `${hasil.length} program${dipilih ? ` untuk ${dipilih.label}` : ""}${formatDipilih ? `, ${formatDipilih}` : ""}`}
        </p>
        <DaftarProgram program={hasil} profesi={dipilih?.label} utama={dipilih?.utama} />
      </div>
    </>
  );
}
