import { ArrowRight } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { TombolWhatsApp } from "@/components/tombol-whatsapp";
import type { Program } from "@/data/program";

export type RingkasanProgram = Pick<
  Program,
  "slug" | "nama" | "janji" | "untuk" | "hasil" | "format"
> & { foto: { src: StaticImageData; alt: string } };

type Props = { program: RingkasanProgram[]; profesi?: string; utama?: string };

export function DaftarProgram({ program, profesi, utama }: Props) {
  return (
    <ul className="mt-6">
      {program.map((p) => (
        <li key={p.slug} className="grid gap-6 border-t-2 border-tinta py-8 lg:grid-cols-[15rem_1.35fr_1fr] lg:gap-10 lg:py-10">
          <Image
            src={p.foto.src}
            alt=""
            sizes="(min-width: 1024px) 240px, 100vw"
            className="aspect-[16/9] w-full object-cover lg:aspect-square"
          />
          <div>
            {p.slug === utama && (
              <p className="mb-2 inline-block bg-terang px-2 py-0.5 font-semibold">Paling cocok untuk {profesi}</p>
            )}
            <h2 className="text-3xl text-biru sm:text-4xl">
              <Link href={`/program/${p.slug}`} className="underline-offset-4 hover:underline">{p.nama}</Link>
            </h2>
            <p className="mt-3 text-xl font-medium text-balance">{p.janji}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href={`/program/${p.slug}`} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-biru underline-offset-4 hover:underline">
                Lihat detail<span className="sr-only"> {p.nama}</span> <ArrowRight aria-hidden className="size-4" />
              </Link>
              <TombolWhatsApp program={p.nama} profesi={profesi} variant="outline" size="default" className="h-11 border-biru text-biru">
                Tanya program ini
              </TombolWhatsApp>
            </div>
          </div>
          <dl className="space-y-4">
            <div><dt className="font-semibold">Untuk</dt><dd className="text-muted-foreground">{p.untuk.join(", ")}</dd></div>
            <div><dt className="font-semibold">Contoh hasil</dt><dd className="text-muted-foreground">{p.hasil[0]}</dd></div>
            <div><dt className="font-semibold">Format</dt><dd className="text-muted-foreground capitalize">{p.format.join(", ")}</dd></div>
          </dl>
        </li>
      ))}
    </ul>
  );
}
