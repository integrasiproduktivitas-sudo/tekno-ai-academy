import type { SlugProgram } from "./program";

/**
 * ALUMNI
 *
 * Sumber: linkproductive.com/services/sekolah-coding-ai-business.
 * Pemilik website sudah memastikan alumni mengizinkan foto, nama, kampus,
 * dan tempat kerjanya tampil. Bila ada yang menarik izin, hapus barisnya di
 * sini dan fotonya di public/foto/alumni/.
 *
 * Foto: public/foto/alumni/<id>.jpg
 */
export type Alumni = {
  id: string;
  nama: string;
  /** Kampus atau sekolah. */
  kampus?: string;
  program: SlugProgram;
  /** Nama program saat alumni belajar, sesuai catatan Link Productive. */
  programAsal?: string;
  /** Yang dikerjakan selama program. */
  proyek: string;
  karier?: { jenis: "kerja" | "magang"; tempat: string };
  tampilDiBeranda?: boolean;
  /** Masih belajar atau sekolah: tampil di halaman Alumni dan program, tidak di beranda. */
  masihPeserta?: boolean;
  /** Isi true selama fotonya belum ada; yang tampil inisial nama. */
  tanpaFoto?: boolean;
};

export const fotoAlumni = (a: Pick<Alumni, "id">) => `/foto/alumni/${a.id}.jpg`;

export const daftarAlumni: Alumni[] = [
  {
    id: "hervi-nur-rahmandien",
    nama: "Hervi Nur Rahmandien",
    kampus: "Universitas Gadjah Mada",
    program: "web-developer-for-business",
    programAsal: "Web Developer",
    proyek: "Merancang, membuat, dan merapikan tampilan serta fungsi website untuk mitra UMKM.",
    karier: { jenis: "kerja", tempat: "IT Developer di CIMB Niaga" },
    tampilDiBeranda: true,
  },
  {
    id: "iskan-mustamir",
    nama: "Iskan Mustamir",
    kampus: "Universitas Gadjah Mada",
    program: "web-developer-for-business",
    programAsal: "Web Developer",
    proyek: "Merancang UI/UX, membangun tampilan, dan memastikan website mendukung kebutuhan mitra UMKM.",
    karier: { jenis: "kerja", tempat: "Network Engineer di PT Bank Central Asia Tbk (BCA)" },
  },
  {
    id: "fadhlan-hisyam",
    nama: "Fadhlan Hisyam",
    kampus: "Universitas Ahmad Dahlan",
    program: "web-developer-for-business",
    programAsal: "Web Developer",
    proyek: "Mengembangkan dan merawat website mitra UMKM: memperbarui fitur, mengelola tampilan, dan menjaganya tetap berjalan.",
    karier: { jenis: "kerja", tempat: "IT Business Analyst di PT Bank Central Asia Tbk (BCA)" },
  },
  {
    id: "muhammad-fajrul-khaq",
    nama: "Muhammad Fajrul Khaq",
    kampus: "STMIK El Rahma Yogyakarta",
    program: "web-developer-for-business",
    programAsal: "Web Developer",
    proyek: "Membangun website mitra UMKM bersama tim dari beberapa kampus, dari rancangan sampai dipakai.",
    karier: { jenis: "kerja", tempat: "IT Developer di Lintasarta" },
  },
  {
    id: "muhammad-ridwan",
    nama: "Muhammad Ridwan",
    kampus: "Siswa SMK Negeri 1 Cilegon, Rekayasa Perangkat Lunak",
    program: "web-developer-for-business",
    programAsal: "Website dan IoT",
    proyek: "Membuat sistem kafe berbasis website untuk Rata Coffee dan Soto Betawi Bang Gofur, serta ikut mengembangkan sistem Koperasi Merah Putih dan website Snapp.Frame.",
    karier: { jenis: "magang", tempat: "Link Productive" },
    masihPeserta: true,
  },
  {
    id: "kevin-arkan-efendi",
    nama: "Kevin Arkan Efendi",
    kampus: "Siswa SMK Negeri 1 Cilegon, Rekayasa Perangkat Lunak",
    program: "web-developer-for-business",
    programAsal: "Website dan IoT",
    proyek: "Ikut mengembangkan sistem Koperasi Merah Putih, sistem permintaan karyawan, website TP PKK Pulomerak, dan website Snapp.Frame.",
    karier: { jenis: "magang", tempat: "Link Productive" },
    masihPeserta: true,
  },
  {
    // Sekolah atau kampus dan foto: [PERLU DIISI]
    id: "dzaka-arya-putera",
    nama: "Dzaka Arya Putera",
    program: "web-developer-for-business",
    programAsal: "Website dan IoT",
    proyek: "Menguji fungsi, keamanan data, dan hak akses pada Mangrove Link.",
    masihPeserta: true,
    tanpaFoto: true,
  },
  {
    // Sekolah atau kampus dan foto: [PERLU DIISI]
    id: "muhammad-fachry",
    nama: "Muhammad Fachry",
    program: "web-developer-for-business",
    programAsal: "Website dan IoT",
    proyek: "Memimpin proyek sistem produksi dan stok untuk KhumKhum, produsen camilan jamur di Kulon Progo.",
    masihPeserta: true,
    tanpaFoto: true,
  },
  {
    // Sekolah atau kampus dan foto: [PERLU DIISI]
    id: "darmawan-wibisono",
    nama: "Darmawan Wibisono",
    program: "web-developer-for-business",
    programAsal: "Website dan IoT",
    proyek: "Ikut mengembangkan sistem produksi dan stok untuk KhumKhum, produsen camilan jamur di Kulon Progo.",
    masihPeserta: true,
    tanpaFoto: true,
  },
  {
    // Sekolah atau kampus dan foto: [PERLU DIISI]
    id: "desia-anjani",
    nama: "Desia Anjani",
    program: "web-developer-for-business",
    programAsal: "Website dan IoT",
    proyek: "Ikut mengembangkan sistem produksi dan stok untuk KhumKhum, produsen camilan jamur di Kulon Progo.",
    masihPeserta: true,
    tanpaFoto: true,
  },
  {
    id: "nurafni-bulandari",
    nama: "Nur’afni Bulandari",
    kampus: "Universitas Gadjah Mada",
    program: "ai-for-office-administration",
    programAsal: "AI for HR & GA",
    proyek: "Mengelola administrasi HR mitra UMKM dan ikut menyusun cara kerja yang lebih tertib.",
    karier: { jenis: "kerja", tempat: "SME Relationship Manager di PT Bank Syariah Indonesia Tbk" },
  },
  {
    id: "yazid-ali-samanhudi",
    nama: "Yazid Ali Samanhudi",
    kampus: "Universitas Sultan Ageng Tirtayasa",
    program: "ai-for-office-administration",
    programAsal: "AI for HR & GA",
    proyek: "Mendampingi mitra UMKM dalam komunikasi bisnis dan pengelolaan SDM, lalu memberi rekomendasi HR & GA.",
    karier: { jenis: "kerja", tempat: "Human Resource Specialist di PT Tiga Putra Raja Banten" },
  },
  {
    id: "intan-sakhety-mahar",
    nama: "Intan Sakhety Mahar",
    kampus: "Universitas Lampung",
    program: "ai-for-office-administration",
    programAsal: "AI for HR & GA",
    proyek: "Mempelajari pengelolaan SDM dan administrasi HR langsung bersama mitra UMKM.",
    karier: { jenis: "magang", tempat: "Human Resource di Kementerian Kelautan dan Perikanan" },
  },
  {
    id: "fina-bidayannashiroh",
    nama: "Fina Bidayannashiroh",
    kampus: "Universitas Mercu Buana",
    program: "ai-for-office-administration",
    programAsal: "AI for HR & GA",
    proyek: "Mengurus administrasi HR dan rekrutmen mitra, termasuk penerapan psikotes.",
    karier: { jenis: "kerja", tempat: "Human Capital Talent Performance & Management di PT Satyalaksana Sangkala Adikarim Perkasa" },
  },
  {
    id: "khadafi-ahmad",
    nama: "Khadafi Ahmad",
    kampus: "Universitas Sultan Ageng Tirtayasa",
    program: "ai-for-office-administration",
    programAsal: "AI for HR & GA",
    proyek: "Mengelola administrasi dan merapikan sistem HR & GA mitra UMKM.",
    karier: { jenis: "kerja", tempat: "General Affair Staff di PT Jasa Raharja (Persero)" },
  },
  {
    id: "masayu-nadia-salsabila",
    nama: "Masayu Nadia Salsabila",
    kampus: "Universitas Gadjah Mada",
    program: "ai-for-office-administration",
    programAsal: "AI for HR & GA",
    proyek: "Menerapkan ilmu manajemen SDM pada pengelolaan karyawan dan administrasi GA mitra UMKM.",
  },
  {
    id: "vania-talitha-veda",
    nama: "Vania Talitha Veda",
    kampus: "Universitas Islam Indonesia",
    program: "ai-for-office-administration",
    programAsal: "AI for Finance",
    proyek: "Menyusun laporan keuangan, mengelola arus kas, dan memakai aplikasi akuntansi untuk mitra UMKM.",
    karier: { jenis: "kerja", tempat: "Finance, Account Receivable di MyRobin.id" },
    tampilDiBeranda: true,
  },
  {
    id: "calista-zahra-maharani",
    nama: "Calista Zahra Maharani",
    kampus: "Universitas Pendidikan Indonesia",
    program: "ai-for-office-administration",
    programAsal: "AI for Finance",
    proyek: "Menjadi Finance Supervisor proyek: mengelola keuangan mitra dan menganalisis laporannya.",
  },
  {
    id: "dea-oktavina",
    nama: "Dea Oktavina",
    kampus: "Universitas Sultan Ageng Tirtayasa",
    program: "ai-for-office-administration",
    programAsal: "AI for Finance",
    proyek: "Menyusun laporan keuangan, menganalisis angka, dan mengelola anggaran mitra UMKM.",
    karier: { jenis: "magang", tempat: "Team Management Internal di Bank Indonesia" },
  },
  {
    id: "dwi-rahmasari",
    nama: "Dwi Rahmasari K",
    kampus: "Universitas Bina Bangsa",
    program: "ai-for-office-administration",
    programAsal: "AI for Finance",
    proyek: "Merapikan pencatatan keuangan mitra UMKM, dari arus kas sampai laporan.",
    karier: { jenis: "kerja", tempat: "Akuntan di Badan Gizi Nasional Lampung" },
  },
  {
    id: "muhamad-widho-santria",
    nama: "Muhamad Widho Santria",
    kampus: "Universitas Sultan Ageng Tirtayasa",
    program: "ai-for-office-administration",
    programAsal: "AI for Purchasing",
    proyek: "Mengelola kebutuhan logistik, menganalisis pembelian, dan menyusun strategi purchasing mitra.",
    karier: { jenis: "kerja", tempat: "Procurement Culinary di Up Partner Venture Studio" },
  },
  {
    id: "dian-nur-jannah",
    nama: "Dian Nur Jannah",
    kampus: "Universitas Gadjah Mada",
    program: "ai-for-office-administration",
    programAsal: "AI for Purchasing",
    proyek: "Memetakan kebutuhan pembelian, menganalisis pemasok, dan mendukung keputusan mitra UMKM.",
  },
  {
    id: "miftachurrohman",
    nama: "Miftachurrohman",
    kampus: "Universitas Negeri Sebelas Maret",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for HSE",
    proyek: "Ikut membangun dan menerapkan Sistem Manajemen K3 (SMK3) berdasarkan PP No. 50 Tahun 2012.",
  },
  {
    id: "rachel-alma-syevina-putri",
    nama: "Rachel Alma Syevina Putri",
    kampus: "Universitas Negeri Sebelas Maret",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for HSE",
    proyek: "Mengenali risiko kerja dan membantu merancang cara kerja yang lebih aman bersama mitra UMKM.",
    karier: { jenis: "magang", tempat: "PT Asahimas Flat Glass Tbk" },
  },
  {
    id: "syifa-maratussolihah",
    nama: "Syifa Mar’atussolihah",
    kampus: "Universitas Sultan Ageng Tirtayasa",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for HSE",
    proyek: "Mengidentifikasi risiko kerja dan menerapkan standar K3 di tempat mitra UMKM.",
    karier: { jenis: "kerja", tempat: "Badan Pusat Statistik" },
  },
  {
    id: "ihya-faizul-iman",
    nama: "Ihya Faizul Iman",
    kampus: "Universitas Sultan Ageng Tirtayasa",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for HSE",
    proyek: "Menjadi HSE Supervisor proyek: memetakan risiko dan menerapkan standar HSE di lapangan.",
  },
  {
    id: "muhammad-hatta-ilham",
    nama: "Muhammad Hatta Ilham",
    kampus: "Universitas Sultan Ageng Tirtayasa",
    program: "ai-industry-smart-manufacturing",
    proyek: "Menganalisis usaha mitra UMKM dan menyusun strategi pengembangannya.",
    karier: { jenis: "kerja", tempat: "PPIC Unit Head di PT Mayora Indah Tbk" },
  },
  {
    id: "wahyu-hadi-sutiyono",
    nama: "Wahyu Hadi Sutiyono",
    kampus: "Universitas Teknologi Yogyakarta",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for PPIC & Production",
    proyek: "Mempelajari alur produksi mitra, menyusun rencana PPIC, dan memperbaiki prosesnya dengan bantuan AI.",
    karier: { jenis: "kerja", tempat: "PT Parkland World Indonesia (PWI)" },
  },
  {
    id: "rurit-usdiantiningsih",
    nama: "Rurit Usdiantiningsih",
    kampus: "Universitas Teknologi Yogyakarta",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for PPIC & Production",
    proyek: "Memahami alur kerja PPIC dan mengelola perencanaan produksi mitra UMKM.",
    karier: { jenis: "kerja", tempat: "Mempeng Pilar Kreasi" },
  },
  {
    id: "rosyid-abdullah",
    nama: "Rosyid Abdullah",
    kampus: "Universitas Teknologi Yogyakarta",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for PPIC & Production",
    proyek: "Mendampingi mitra UMKM selama 5 bulan, dari proses produksi sampai perencanaan PPIC.",
    karier: { jenis: "kerja", tempat: "Ningbo Borine Electric Appliance Co., Ltd." },
  },
  {
    id: "wita-astika-noveza",
    nama: "Wita Astika Noveza",
    kampus: "Universitas Sultan Ageng Tirtayasa",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for PPIC & Production",
    proyek: "Mempelajari proses produksi mitra dari dasar, lalu menyusun perencanaan dan kontrolnya.",
    karier: { jenis: "kerja", tempat: "Production Planning Control di PT Sabatani Global Solusindo" },
    tampilDiBeranda: true,
  },
  {
    id: "adisa-saffa-kamilla",
    nama: "Adisa Saffa Kamilla",
    kampus: "Universitas Sultan Ageng Tirtayasa",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for PPIC & Production",
    proyek: "Memetakan alur produksi dan perencanaan PPIC untuk membantu produktivitas mitra UMKM.",
    karier: { jenis: "kerja", tempat: "Politeknik Krakatau" },
  },
  {
    id: "daniel-farhan-hanif",
    nama: "Daniel Farhan Hanif",
    kampus: "Universitas Pembangunan Nasional",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for Quality Assurance",
    proyek: "Memeriksa kualitas produk, menganalisis proses, dan menerapkan standar mutu di usaha mitra.",
    karier: { jenis: "kerja", tempat: "Operation Auditor & QA Inspector di Shopee Xpress" },
  },
  {
    id: "salsabila-cahya-utami",
    nama: "Salsabila Cahya Utami",
    kampus: "Universitas Sultan Ageng Tirtayasa",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for Quality Assurance",
    proyek: "Menganalisis kinerja usaha mitra dan menyusun indikator KPI.",
    karier: { jenis: "kerja", tempat: "Project & KPI Management di PT KMK Global Sports" },
  },
  {
    id: "mustika-carolin",
    nama: "Mustika Carolin",
    kampus: "Universitas Sultan Ageng Tirtayasa",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for Quality Assurance",
    proyek: "Mempelajari standar kualitas dan proses kontrol, lalu menerapkannya di usaha mitra.",
  },
  {
    id: "putri-noor-halimah",
    nama: "Putri Noor Halimah",
    kampus: "Universitas Muhammadiyah Yogyakarta",
    program: "ai-industry-smart-manufacturing",
    programAsal: "AI for Quality Assurance",
    proyek: "Menguji dan menganalisis kualitas produk mitra UMKM agar sesuai standar.",
  },
];

/** Video wawancara alumni di YouTube Link Productive. */
export const videoAlumni = [
  { id: "VuGGY5uuTi0", nama: "Arman", judul: "Cerita nyata alumni pakai AI untuk bisnis" },
  { id: "FnEt0SUklHM", nama: "Arsyi", judul: "Dari manual ke digital: saat proses bisnis mulai berubah" },
];
