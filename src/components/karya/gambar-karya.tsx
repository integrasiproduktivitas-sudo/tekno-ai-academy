import Image from "next/image";
import type { Karya } from "@/data/karya";

/** Berkasnya sudah kecil, jadi tidak perlu diolah lagi oleh server. */
export function GambarKarya({ karya, preload }: { karya: Pick<Karya, "id" | "nama">; preload?: boolean }) {
  return (
    <Image
      src={`/karya/${karya.id}.webp`}
      alt={`Tampilan layar ${karya.nama}`}
      width={1000}
      height={524}
      unoptimized
      preload={preload}
      className="w-full border border-border"
    />
  );
}

/** Pengganti sementara selama tangkapan layar belum ada. */
export function LogoKarya({ nama, logo }: { nama: string; logo: string }) {
  return (
    <div className="flex aspect-[1000/524] items-center justify-center border border-border bg-white p-3">
      {logo ? (
        <Image src={`/logo/${logo}.webp`} alt={`Logo ${nama}`} width={240} height={156} unoptimized className="h-full w-auto max-w-full object-contain" />
      ) : (
        <span aria-hidden className="text-center font-judul text-2xl font-bold text-biru">{nama}</span>
      )}
    </div>
  );
}
