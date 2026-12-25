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
  { tanya: "Berapa biaya pelatihan tim?", jawab: "Isi form penawaran. Kami siapkan biayanya sesuai program, jumlah peserta, dan format yang Anda pilih." },
  { tanya: "Berapa jumlah peserta minimal?", jawab: "Tulis perkiraan jumlah peserta di form. Kami beri tahu pilihan yang sesuai untuk tim Anda." },
  { tanya: "Bisa diadakan di tempat kami?", jawab: "Tulis lokasi tim Anda di kolom kebutuhan. Kami cek dulu, lalu kabari pilihan yang tersedia." },
  { tanya: "Apakah peserta harus paham IT?", jawab: "Tidak. Program AI disusun untuk peserta non-teknis, dan program website dimulai dari dasar." },
];
