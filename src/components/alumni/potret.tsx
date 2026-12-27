import Image from "next/image";
import { fotoAlumni, type Alumni } from "@/data/alumni";
import { cn } from "@/lib/utils";

type Props = { alumni: Pick<Alumni, "id" | "nama" | "masihPeserta" | "tanpaFoto">; className?: string; preload?: boolean };

/** Latar putih foto asli menyatu dengan warna kotak lewat mix-blend-multiply. */
export function Potret({ alumni, className, preload }: Props) {
  if (alumni.tanpaFoto) {
    const inisial = alumni.nama.split(" ").slice(0, 2).map((k) => k[0]).join("");
    return (
      <div aria-hidden className={cn("grid aspect-[5/6] place-items-center bg-[#d3e4f3] font-judul text-3xl font-bold text-biru-tua", className)}>
        {inisial}
      </div>
    );
  }
  return (
    <div className={cn("relative isolate aspect-[5/6] overflow-hidden bg-[#d3e4f3]", className)}>
      <Image
        src={fotoAlumni(alumni)}
        alt={`Foto ${alumni.nama}, ${alumni.masihPeserta ? "peserta" : "alumni"}`}
        fill
        preload={preload}
        unoptimized
        className="object-cover object-[50%_20%] mix-blend-multiply"
      />
    </div>
  );
}
