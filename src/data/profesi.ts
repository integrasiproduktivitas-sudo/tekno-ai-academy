import type { SlugProgram } from "./program";

export type Profesi = {
  id: string;
  label: string;
  /** Program yang paling cocok. */
  utama: SlugProgram;
  /** Kebutuhan yang dijawab program itu, melanjutkan kalimat "Anda bisa berlatih ...". */
  latihan: string;
  /** Pilihan lain, bila ada. */
  alternatif?: SlugProgram;
};

export const daftarProfesi: Profesi[] = [
  { id: "karyawan", label: "Karyawan", utama: "ai-business-productivity", latihan: "menyusun laporan, email, dan notulen rapat dengan AI", alternatif: "ai-for-office-administration" },
  { id: "pemilik-usaha", label: "Pemilik usaha", utama: "ai-business-productivity", latihan: "membuat materi promosi, SOP, dan membaca data penjualan sederhana", alternatif: "web-developer-for-business" },
  { id: "freelancer", label: "Freelancer", utama: "ai-business-productivity", latihan: "menyiapkan presentasi dan dokumen klien lebih cepat", alternatif: "web-developer-for-business" },
  { id: "mahasiswa", label: "Mahasiswa", utama: "web-developer-for-business", latihan: "membuat website yang bisa masuk portofolio", alternatif: "ai-business-productivity" },
  { id: "calon-web-developer", label: "Calon web developer", utama: "web-developer-for-business", latihan: "membangun website bisnis dari dasar sampai tayang" },
  { id: "admin", label: "Admin", utama: "ai-for-office-administration", latihan: "membuat dokumen, notulen, dan laporan rutin" },
  { id: "hr", label: "HR", utama: "ai-for-office-administration", latihan: "menulis deskripsi pekerjaan, menyaring CV, dan menyusun KPI" },
  { id: "finance", label: "Finance", utama: "ai-for-office-administration", latihan: "menyusun anggaran, membaca arus kas, dan merapikan laporan" },
  { id: "purchasing", label: "Purchasing", utama: "ai-for-office-administration", latihan: "membandingkan vendor dan menyiapkan dokumen pengadaan" },
  { id: "produksi", label: "Produksi", utama: "ai-industry-smart-manufacturing", latihan: "memantau proses dan menganalisis target produksi" },
  { id: "ppic", label: "PPIC", utama: "ai-industry-smart-manufacturing", latihan: "membuat perkiraan produksi dan merencanakan kapasitas" },
  { id: "qc", label: "QC", utama: "ai-industry-smart-manufacturing", latihan: "membuat checklist inspeksi digital dan menganalisis cacat produk" },
  { id: "hse", label: "HSE", utama: "ai-industry-smart-manufacturing", latihan: "mengenali risiko dan mencatat inspeksi keselamatan secara digital" },
  { id: "maintenance", label: "Maintenance", utama: "ai-industry-smart-manufacturing", latihan: "memantau kondisi mesin dan mengatur jadwal perawatan" },
];
