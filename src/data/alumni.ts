import type { SlugProgram } from "./program";

/**
 * CERITA ALUMNI
 *
 * Cerita di bawah dirangkum per bidang dari catatan Link Productive.
 * Satu cerita bisa mewakili beberapa alumni, jadi ubah menjadi cerita
 * satu orang saat menambahkan nama.
 *
 * Nama, foto, dan tempat kerja hanya tampil bila izinnya bernilai true.
 * Jangan menulis nama, foto, atau tempat kerja di file ini sebelum alumni
 * mengizinkan, karena isi file ikut tersimpan di riwayat kode.
 *
 * Contoh setelah izin diterima:
 *   nama: "...",
 *   izin: { nama: true, foto: false, tempatKerja: false },
 */
export type CeritaAlumni = {
  id: string;
  program: SlugProgram;
  /** Nama program saat alumni belajar, sesuai catatan Link Productive. */
  programAsal: string;
  judul: string;
  cerita: string;
  nama?: string;
  foto?: string;
  tempatKerja?: string;
  izin: { nama: boolean; foto: boolean; tempatKerja: boolean };
  tampilDiBeranda?: boolean;
};

const belumAdaIzin = { nama: false, foto: false, tempatKerja: false };

const ceritaMentah: CeritaAlumni[] = [
  {
    id: "web-umkm",
    program: "web-developer-for-business",
    programAsal: "Web Developer",
    judul: "Membuat website untuk usaha yang benar-benar berjalan",
    cerita:
      "Merancang antarmuka, membangun halaman, lalu memastikan website mendukung kebutuhan mitra UMKM. Pengerjaannya dilakukan bersama tim dari beberapa kampus.",
    izin: belumAdaIzin,
    tampilDiBeranda: true,
  },
  {
    id: "finance-umkm",
    program: "ai-for-office-administration",
    programAsal: "AI for Finance",
    judul: "Merapikan pembukuan mitra UMKM",
    cerita:
      "Menyusun laporan keuangan, mengelola arus kas, dan memakai aplikasi akuntansi bersama pemilik usaha.",
    izin: belumAdaIzin,
    tampilDiBeranda: true,
  },
  {
    id: "hse-umkm",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for HSE",
    judul: "Memetakan risiko di tempat kerja mitra",
    cerita:
      "Mengenali potensi bahaya dan membantu merancang cara kerja yang lebih aman bersama mitra UMKM.",
    izin: belumAdaIzin,
    tampilDiBeranda: true,
  },
  {
    id: "web-perawatan",
    program: "web-developer-for-business",
    programAsal: "Web Developer",
    judul: "Merawat website yang sudah dipakai pelanggan",
    cerita:
      "Memperbarui fitur, merapikan tampilan, dan menjaga website mitra UMKM tetap berjalan baik.",
    izin: belumAdaIzin,
  },
  {
    id: "hr-administrasi",
    program: "ai-for-office-administration",
    programAsal: "AI for HR & GA",
    judul: "Menata administrasi karyawan usaha kecil",
    cerita:
      "Membantu mitra mengelola administrasi HR, menyiapkan proses rekrutmen, dan menyusun cara kerja yang lebih tertib.",
    izin: belumAdaIzin,
  },
  {
    id: "purchasing-vendor",
    program: "ai-for-office-administration",
    programAsal: "AI for Purchasing",
    judul: "Menyusun strategi pembelian",
    cerita:
      "Memetakan kebutuhan barang, menganalisis pemasok, dan mendukung keputusan pembelian mitra.",
    izin: belumAdaIzin,
  },
  {
    id: "ppic-produksi",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for PPIC & Production",
    judul: "Merencanakan produksi dari alur yang nyata",
    cerita:
      "Mempelajari alur produksi mitra dari dasar, lalu menyusun perencanaan dan kontrol produksinya.",
    izin: belumAdaIzin,
  },
  {
    id: "qa-mutu",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for Quality Assurance",
    judul: "Menjaga mutu produk mitra",
    cerita:
      "Memeriksa standar kualitas, menganalisis proses, dan membantu menyusun indikator kinerja.",
    izin: belumAdaIzin,
  },
];

/** Selalu pakai daftar ini di halaman: data tanpa izin sudah dibuang. */
export const daftarAlumni: CeritaAlumni[] = ceritaMentah.map((a) => ({
  ...a,
  nama: a.izin.nama ? a.nama : undefined,
  foto: a.izin.foto ? a.foto : undefined,
  tempatKerja: a.izin.tempatKerja ? a.tempatKerja : undefined,
}));
