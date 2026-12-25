import type { Metadata } from "next";
import { Suspense } from "react";
import { Ajakan } from "@/components/beranda/ajakan";
import { Penyaring, TampilanPenyaring } from "@/components/program/penyaring";
import { domainSitus } from "@/config/site";
import { daftarProfesi } from "@/data/profesi";
import { daftarProgram } from "@/data/program";

export const metadata: Metadata = {
  title: "Program belajar coding dan AI",
  description:
    "Bandingkan empat program Tekno AI Academy dan saring menurut pekerjaan serta format online atau offline.",
  alternates: domainSitus ? { canonical: "/program" } : undefined,
};

export default function HalamanProgram() {
  const data = {
    profesi: daftarProfesi.map(({ id, label, utama, alternatif }) => ({ id, label, utama, alternatif })),
    program: daftarProgram.map(({ slug, nama, janji, untuk, hasil, format, foto }) => ({
      slug, nama, janji, untuk, hasil, format, foto,
    })),
  };
  return (
    <>
      <div className="wadah pt-10 pb-10 lg:pt-16 lg:pb-12">
        <h1 className="max-w-3xl text-[2.6rem] leading-[1.08] font-extrabold sm:text-6xl">Pilih program sesuai pekerjaan Anda</h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Semua program dimulai dari nol dan diisi praktik. Saring daftarnya untuk melihat yang paling dekat dengan pekerjaan Anda.
        </p>
      </div>
      <Suspense fallback={<TampilanPenyaring {...data} />}>
        <Penyaring {...data} />
      </Suspense>
      <Ajakan />
    </>
  );
}
