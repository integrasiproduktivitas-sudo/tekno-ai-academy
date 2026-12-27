import Image from "next/image";
import type { Karya } from "@/data/karya";

/** Berkasnya sudah kecil, jadi tidak perlu diolah lagi oleh server. */
export function GambarKarya({ karya, preload }: { karya: Pick<Karya, "id" | "nama"> & { hanyaLogo?: boolean }; preload?: boolean }) {
  return (
    <Image
      src={`/karya/${karya.id}.webp`}
      alt={`${karya.hanyaLogo ? "Logo" : "Tampilan layar"} ${karya.nama}`}
      width={1000}
      height={524}
      unoptimized
      preload={preload}
      className="w-full border border-border"
    />
  );
}
