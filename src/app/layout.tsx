import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { BilahWhatsApp, IsiBilah } from "@/components/layout/bilah-whatsapp";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { domainSitus, situs } from "@/config/site";
import { daftarProgram } from "@/data/program";
import "./globals.css";

const judul = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-judul-web",
});
const teks = Instrument_Sans({ subsets: ["latin"], variable: "--font-teks" });

export const metadata: Metadata = {
  metadataBase: domainSitus ? new URL(domainSitus) : undefined,
  title: {
    default: `${situs.nama}: belajar coding dan AI dari nol lewat proyek nyata`,
    template: `%s | ${situs.nama}`,
  },
  description: situs.deskripsi,
  openGraph: { siteName: situs.nama, locale: "id_ID", type: "website" },
};

const namaProgram = Object.fromEntries(daftarProgram.map((p) => [p.slug, p.nama]));

export const viewport: Viewport = { themeColor: "#01142D" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${judul.variable} ${teks.variable}`}>
      {/* Ruang di bawah untuk bilah WhatsApp di HP */}
      <body className="pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a
          href="#isi"
          className="sr-only z-50 bg-terang px-4 py-3 font-semibold text-tinta focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Langsung ke isi
        </a>
        <Header />
        <main id="isi">{children}</main>
        <Footer />
        <Suspense fallback={<IsiBilah />}>
          <BilahWhatsApp namaProgram={namaProgram} />
        </Suspense>
      </body>
    </html>
  );
}
