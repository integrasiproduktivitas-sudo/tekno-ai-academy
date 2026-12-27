import Image from "next/image";
import { logoAlat } from "@/data/alat-ai";
import { cn } from "@/lib/utils";

/** Nama alat AI beserta logo kecilnya, dalam satu baris yang bisa turun. */
export function DaftarAlat({ alat, className }: { alat: string[]; className?: string }) {
  return (
    <span className={cn("flex flex-wrap gap-x-5 gap-y-2", className)}>
      {alat.map((nama) => {
        const src = logoAlat(nama);
        return (
          <span key={nama} className="inline-flex items-center gap-2">
            {src && <Image src={src} alt="" width={20} height={20} unoptimized className="size-5 shrink-0" />}
            {nama}
          </span>
        );
      })}
    </span>
  );
}
