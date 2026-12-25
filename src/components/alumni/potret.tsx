import Image from "next/image";
import { fotoAlumni, type Alumni } from "@/data/alumni";
import { cn } from "@/lib/utils";

type Props = { alumni: Pick<Alumni, "id" | "nama">; sizes: string; className?: string; preload?: boolean };

/** Latar putih foto asli menyatu dengan warna kotak lewat mix-blend-multiply. */
export function Potret({ alumni, sizes, className, preload }: Props) {
  return (
    <div className={cn("relative isolate aspect-[5/6] overflow-hidden bg-[#d3e4f3]", className)}>
      <Image
        src={fotoAlumni(alumni)}
        alt={`Foto ${alumni.nama}, alumni`}
        fill
        preload={preload}
        sizes={sizes}
        className="object-cover object-[50%_20%] mix-blend-multiply"
      />
    </div>
  );
}
