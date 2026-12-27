import type { Metadata } from "next";
import { Ajakan } from "@/components/beranda/ajakan";
import { AlatAi } from "@/components/beranda/alat-ai";
import { BantuanAi } from "@/components/beranda/bantuan-ai";
import { CariProgram } from "@/components/beranda/cari-program";
import { CaraBelajar } from "@/components/beranda/cara-belajar";
import { CeritaAlumni } from "@/components/beranda/cerita-alumni";
import { EmpatProgram } from "@/components/beranda/empat-program";
import { BagianFaq } from "@/components/beranda/faq";
import { Hero } from "@/components/beranda/hero";
import { RingkasKarier } from "@/components/beranda/ringkas-karier";
import { UmkmEkosistem } from "@/components/beranda/umkm-ekosistem";
import { KaryaPeserta } from "@/components/beranda/karya-peserta";
import { Pameran } from "@/components/beranda/pameran";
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
      <CariProgram />
      <UmkmEkosistem />
      <EmpatProgram />
      <AlatAi />
      <PelatihanGratis />
      <CaraBelajar />
      <KaryaPeserta />
      <Pameran />
      <CeritaAlumni />
      <BantuanAi />
      <RingkasKarier />
      <BagianFaq daftar={faqUmum} />
      <Ajakan />
    </>
  );
}
