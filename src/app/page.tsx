import type { Metadata } from "next";
import { Ajakan } from "@/components/beranda/ajakan";
import { BantuanAi } from "@/components/beranda/bantuan-ai";
import { CaraBelajar } from "@/components/beranda/cara-belajar";
import { CeritaAlumni } from "@/components/beranda/cerita-alumni";
import { EmpatProgram } from "@/components/beranda/empat-program";
import { BagianFaq } from "@/components/beranda/faq";
import { Hero } from "@/components/beranda/hero";
import { PilihProfesi } from "@/components/beranda/pilih-profesi";
import { RingkasKarier } from "@/components/beranda/ringkas-karier";
import { PelatihanGratis } from "@/components/pelatihan-gratis";
import { DataTerstruktur } from "@/components/data-terstruktur";
import { domainSitus } from "@/config/site";
import { faqUmum } from "@/data/faq";
import { skemaOrganisasi } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: domainSitus ? { canonical: "/" } : undefined,
};

export default function Beranda() {
  return (
    <>
      <DataTerstruktur data={skemaOrganisasi()} />
      <Hero />
      <PilihProfesi />
      <EmpatProgram />
      <CaraBelajar />
      <BantuanAi />
      <RingkasKarier />
      <CeritaAlumni />
      <PelatihanGratis />
      <BagianFaq daftar={faqUmum} />
      <Ajakan />
    </>
  );
}
