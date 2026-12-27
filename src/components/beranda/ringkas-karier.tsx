import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { bidangKarier } from "@/data/karier";

export function RingkasKarier() {
  return (
    <section aria-labelledby="judul-karier" className="bg-tinta text-white">
      <div className="wadah py-16 lg:py-24">
        <h2 id="judul-karier" className="max-w-3xl text-4xl sm:text-5xl">Semua bidang ini bisa memakai AI</h2>
        <p className="mt-4 max-w-2xl text-lg text-perak">Pilih bidang untuk melihat posisi, yang perlu dipelajari, dan ide proyek pertamanya.</p>
        <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
          {bidangKarier.map((b) => (
            <li key={b.id} className="border-t border-white/30">
              <Link href={`/karier#${b.id}`} className="group flex min-h-16 items-center justify-between gap-4 py-3 font-judul text-xl font-semibold hover:text-terang sm:text-2xl">
                {b.bidang} <ArrowRight aria-hidden className="size-5 shrink-0 text-terang" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-3 border-l-4 border-terang pl-5 sm:flex sm:items-center sm:justify-between sm:gap-8">
          <p className="max-w-2xl text-lg">
            Ekosistem Link Productive juga kami siapkan sebagai tempat magang peserta nantinya.
          </p>
          <Link href="/karier#magang" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-semibold text-terang underline-offset-4 hover:underline">
            Lihat peluang magang <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
