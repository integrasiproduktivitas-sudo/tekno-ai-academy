import type { Faq } from "./faq";
import type { SlugProgram } from "./program";

/** Kebutuhan tim dan program yang menjawabnya. */
export const kebutuhanTim: { bagian: string; isi: string; program: SlugProgram }[] = [
  { bagian: "Admin, HR, finance, purchasing", isi: "Laporan rutin, dokumen, rekrutmen, anggaran, dan pengadaan.", program: "ai-for-office-administration" },
  { bagian: "Produksi, PPIC, QC, HSE, maintenance", isi: "Perencanaan produksi, inspeksi, perawatan mesin, dan keselamatan kerja.", program: "ai-industry-smart-manufacturing" },
  { bagian: "Tim lintas bagian", isi: "Dasar memakai AI untuk menulis, menyusun presentasi, dan membaca data.", program: "ai-business-productivity" },
  { bagian: "Pemasaran dan digital", isi: "Website perusahaan, landing page, dan integrasi WhatsApp.", program: "web-developer-for-business" },
];

export const faqPerusahaan: Faq[] = [
  { tanya: "Berapa biaya pelatihan tim?", jawab: "Biaya: [PERLU DIISI]. Isi form supaya kami bisa menyiapkan penawaran sesuai kebutuhan Anda." },
  { tanya: "Berapa jumlah peserta minimal?", jawab: "Jumlah peserta minimal: [PERLU DIISI]." },
  { tanya: "Bisa diadakan di tempat kami?", jawab: "Lokasi pelatihan yang tersedia: [PERLU DIISI]. Tulis lokasi tim Anda di form agar bisa kami cek." },
  { tanya: "Apakah peserta harus paham IT?", jawab: "Tidak. Program AI disusun untuk peserta non-teknis, dan program website dimulai dari dasar." },
];
