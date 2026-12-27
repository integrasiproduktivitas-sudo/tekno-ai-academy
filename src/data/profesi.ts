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

/** Pertanyaan kedua di kuis "Program mana yang cocok". */
export type Tujuan = {
  id: string;
  label: string;
  /** Program tetap untuk tujuan ini. Kosongkan bila mengikuti pekerjaan. */
  program?: SlugProgram;
};

export const daftarTujuan: Tujuan[] = [
  { id: "cepat", label: "Mempercepat pekerjaan harian" },
  { id: "data", label: "Merapikan data dan laporan" },
  { id: "website", label: "Membuat website atau proyek IoT", program: "web-developer-for-business" },
  { id: "promosi", label: "Membuat promosi dan video", program: "ai-business-productivity" },
  { id: "belum-tahu", label: "Belum tahu, mau lihat dulu" },
];

export const caraBelajar = [
  { id: "online", label: "Online" },
  { id: "offline", label: "Tatap muka" },
  { id: "bebas", label: "Keduanya boleh" },
];

/** Tujuan didahulukan, lalu pekerjaan. Program yang tidak terpilih menjadi pilihan lain. */
export function sarankanProgram(profesi: Profesi, tujuan: Tujuan): { utama: SlugProgram; alternatif?: SlugProgram } {
  const bukanWebsite = tujuan.id === "cepat" || tujuan.id === "data";
  const utama =
    tujuan.program ??
    (bukanWebsite && profesi.utama === "web-developer-for-business" ? "ai-business-productivity" : profesi.utama);
  return { utama, alternatif: utama === profesi.utama ? profesi.alternatif : profesi.utama };
}
