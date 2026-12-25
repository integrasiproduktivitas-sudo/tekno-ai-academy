import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { tugasAi } from "@/data/panduan-ai";

export function BantuanAi() {
  return (
    <section aria-labelledby="judul-bantuan" className="wadah grid gap-8 pb-16 lg:grid-cols-[1fr_1.7fr] lg:gap-14 lg:pb-24">
      <div>
        <h2 id="judul-bantuan" className="text-4xl sm:text-5xl">AI bisa bantu apa di pekerjaan Anda?</h2>
        <p className="mt-4 text-lg text-muted-foreground">Lihat pilihan alat dan contoh perintah yang bisa langsung dicoba.</p>
      </div>
      <ul>
        {tugasAi.map((t) => (
          <li key={t.id} className="border-t last:border-b">
            <Link href={`/panduan-ai#${t.id}`} className="group flex min-h-14 items-center justify-between gap-4 py-3">
              <span>
                <span className="block text-lg font-semibold group-hover:text-biru">{t.tugas}</span>
                <span className="text-muted-foreground">{t.alat.join(", ")}</span>
              </span>
              <ArrowRight aria-hidden className="size-5 shrink-0 text-biru" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
