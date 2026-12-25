import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import { ambilProgram, type SlugProgram } from "@/data/program";
import { cn } from "@/lib/utils";
import { ContohInspeksi, ContohKantor, ContohPrompt, ContohWebsite } from "./contoh-latihan";

function Keterangan({ slug, terang = false }: { slug: SlugProgram; terang?: boolean }) {
  const p = ambilProgram(slug)!;
  return (
    <div>
      <h3 className={cn("text-3xl sm:text-4xl", !terang && "text-biru")}>{p.nama}</h3>
      <p className="mt-3 text-xl font-medium text-balance">{p.janji}</p>
      <p className={cn("mt-3 max-w-prose", terang ? "text-white/85" : "text-muted-foreground")}>{p.ringkasan}</p>
      <p className="mt-4"><span className="font-semibold">Untuk:</span> {p.untuk.join(", ")}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link
          href={`/program/${slug}`}
          className={cn("inline-flex min-h-11 items-center gap-1.5 font-semibold underline-offset-4 hover:underline", !terang && "text-biru")}
        >
          Lihat detail<span className="sr-only"> {p.nama}</span> <ArrowRight aria-hidden className="size-4" />
        </Link>
        <TombolWhatsApp program={p.nama} variant={terang ? "cta" : "outline"} size="default" className={cn("h-11", !terang && "border-biru text-biru")}>
          Tanya program ini
        </TombolWhatsApp>
      </div>
    </div>
  );
}

function Contoh({ children }: { children: React.ReactNode }) {
  return (
    <figure>
      {children}
      <figcaption className="mt-3 text-sm opacity-80">Contoh latihan, bukan data peserta</figcaption>
    </figure>
  );
}

export function EmpatProgram() {
  return (
    <section aria-labelledby="judul-program">
      <div className="wadah pt-16 lg:pt-24">
        <h2 id="judul-program" className="max-w-2xl text-4xl sm:text-5xl">Empat program, empat jenis proyek</h2>

        <article className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
          <Keterangan slug="ai-business-productivity" />
          <Contoh><div className="border"><ContohPrompt /></div></Contoh>
        </article>

        <article className="mt-16 grid items-center gap-8 lg:mt-24 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div className="lg:order-2"><Keterangan slug="web-developer-for-business" /></div>
          <Contoh><ContohWebsite /></Contoh>
        </article>

        <article className="mt-16 grid gap-8 pb-16 lg:mt-24 lg:grid-cols-[1fr_1.2fr] lg:gap-14 lg:pb-24">
          <Keterangan slug="ai-for-office-administration" />
          <Contoh><ContohKantor /></Contoh>
        </article>
      </div>

      <article className="atas-navy bg-tinta text-white">
        <div className="wadah grid items-center gap-8 py-16 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <Keterangan slug="ai-industry-smart-manufacturing" terang />
          <Contoh><ContohInspeksi /></Contoh>
        </div>
      </article>
    </section>
  );
}
