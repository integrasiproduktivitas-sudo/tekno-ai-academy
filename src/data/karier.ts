import type { SlugProgram } from "./program";

/**
 * KARIER AI DAN TEKNOLOGI
 * Informasi umum tentang bidang kerja. Jangan menulis gaji, jumlah lowongan,
 * atau janji diterima kerja tanpa sumber.
 */
export type BidangKarier = {
  id: string;
  bidang: string;
  ringkas: string;
  posisi: string[];
  peranAi: string;
  dipelajari: string;
  portofolio: string;
  program: SlugProgram;
  /** Id alumni di src/data/alumni.ts yang bekerja di bidang ini. */
  alumni?: string[];
};

export const bidangKarier: BidangKarier[] = [
  {
    id: "web-ai",
    bidang: "Website berbasis AI",
    ringkas: "Membuat website yang bisa menjawab pertanyaan, mencari isi dokumen, atau menyusun teks untuk penggunanya.",
    posisi: ["Web developer", "Frontend atau backend developer", "Pengembang aplikasi AI"],
    peranAi: "Membantu menulis dan memeriksa kode, sekaligus menjadi fitur di dalam website lewat API.",
    dipelajari: "HTML, CSS, JavaScript, database, dan cara menghubungkan API AI dengan aman.",
    portofolio: "Website toko dengan asisten yang menjawab pertanyaan dari daftar produk.",
    program: "web-developer-for-business",
    alumni: ["hervi-nur-rahmandien", "muhammad-fajrul-khaq"],
  },
  {
    id: "iot",
    bidang: "Website dan perangkat IoT",
    ringkas: "Menghubungkan sensor dan mesin ke website, supaya kondisinya terlihat dari HP atau kantor.",
    posisi: ["IoT developer", "Teknisi otomasi", "Pengembang dashboard"],
    peranAi: "Membantu menulis kode perangkat, membaca pola data sensor, dan menandai nilai yang tidak wajar.",
    dipelajari: "Dasar sensor dan mikrokontroler seperti ESP32, pengiriman data, dan pembuatan dashboard web.",
    portofolio: "Pemantau suhu ruangan yang tampil di website dan memberi peringatan.",
    program: "web-developer-for-business",
  },
  {
    id: "administrasi",
    bidang: "Administrasi dan HR",
    ringkas: "Mengurus dokumen, jadwal, dan data karyawan dengan pekerjaan berulang yang lebih ringan.",
    posisi: ["Staf administrasi", "Staf HR dan GA", "Asisten virtual"],
    peranAi: "Menyusun konsep surat, notulen, SOP, deskripsi pekerjaan, dan ringkasan dokumen.",
    dipelajari: "Menulis perintah yang jelas, mengolah spreadsheet, dan menjaga kerahasiaan data karyawan.",
    portofolio: "Satu paket SOP, templat notulen, dan alur rekrutmen untuk usaha kecil.",
    program: "ai-for-office-administration",
    alumni: ["yazid-ali-samanhudi", "khadafi-ahmad"],
  },
  {
    id: "keuangan",
    bidang: "Keuangan dan purchasing",
    ringkas: "Merapikan pencatatan, membaca arus kas, dan membandingkan penawaran pemasok.",
    posisi: ["Staf finance", "Staf akuntansi", "Staf purchasing atau procurement"],
    peranAi: "Membuat rumus, meringkas laporan, dan menyusun tabel perbandingan. Angkanya tetap diperiksa orang.",
    dipelajari: "Dasar akuntansi, Excel atau Google Sheets, dan cara memeriksa hasil AI.",
    portofolio: "Laporan arus kas dan tabel perbandingan vendor dari data contoh.",
    program: "ai-for-office-administration",
    alumni: ["vania-talitha-veda", "muhamad-widho-santria"],
  },
  {
    id: "video",
    bidang: "Video dan konten",
    ringkas: "Membuat video promosi, konten media sosial, dan materi iklan untuk usaha.",
    posisi: ["Editor video", "Kreator konten", "Staf pemasaran digital"],
    peranAi: "Membantu ide dan naskah, membuat subtitle, merapikan suara, dan memotong rekaman.",
    dipelajari: "Menulis naskah pendek, mengambil gambar, menyunting, serta memahami hak cipta dan izin wajah.",
    portofolio: "Tiga video pendek untuk satu usaha, dari naskah sampai siap tayang.",
    program: "ai-business-productivity",
  },
  {
    id: "otomasi",
    bidang: "Data dan otomatisasi",
    ringkas: "Mengubah data mentah menjadi laporan dan membuat aplikasi saling terhubung.",
    posisi: ["Staf analisis data", "Business analyst", "Spesialis otomatisasi proses"],
    peranAi: "Menjelaskan pola data, membuat rumus, dan merancang alur kerja otomatis.",
    dipelajari: "Spreadsheet, dasar statistik, dashboard, dan alat otomatisasi seperti Zapier, Make, atau n8n.",
    portofolio: "Dashboard penjualan yang terisi otomatis dari form pesanan.",
    program: "ai-business-productivity",
  },
  {
    id: "industri",
    bidang: "Industri dan manufaktur",
    ringkas: "Merencanakan produksi, menjaga mutu, merawat mesin, dan mengurangi risiko kerja.",
    posisi: ["Staf PPIC", "Quality control", "Staf HSE", "Staf maintenance"],
    peranAi: "Meringkas laporan produksi, mengelompokkan temuan cacat, dan menyusun konsep checklist.",
    dipelajari: "Alur produksi, standar mutu dan K3, serta cara membaca data mesin.",
    portofolio: "Dashboard produksi harian atau analisis penyebab cacat dari data contoh.",
    program: "ai-industry-smart-manufacturing",
    alumni: ["muhammad-hatta-ilham", "daniel-farhan-hanif"],
  },
  {
    id: "usaha",
    bidang: "Usaha sendiri dan freelance",
    ringkas: "Menjalankan usaha atau menawarkan jasa dengan alat yang dulu butuh tim lebih besar.",
    posisi: ["Pemilik usaha", "Freelancer website atau desain", "Konsultan AI untuk usaha kecil"],
    peranAi: "Membantu teks promosi, proposal, balasan pelanggan, dan pembukuan sederhana.",
    dipelajari: "Mengenali kebutuhan klien, menentukan harga, membuat proposal, dan menyelesaikan proyek tepat waktu.",
    portofolio: "Satu proyek nyata untuk usaha di sekitar Anda, lengkap dengan cerita prosesnya.",
    program: "ai-business-productivity",
  },
];

export const langkahKarier = [
  { judul: "Pilih satu bidang", isi: "Mulai dari yang dekat dengan pekerjaan, jurusan, atau minat Anda." },
  { judul: "Kuasai dasarnya", isi: "AI mempercepat pekerjaan, tetapi Anda tetap perlu tahu mana hasil yang benar." },
  { judul: "Kerjakan proyek nyata", isi: "Bantu satu usaha kecil atau selesaikan masalah di tempat kerja Anda." },
  { judul: "Susun portofolio", isi: "Tunjukkan masalahnya, yang Anda kerjakan, bagian yang dibantu AI, dan hasilnya." },
  { judul: "Lamar atau tawarkan jasa", isi: "Sesuaikan CV dengan posisi yang dituju dan sertakan tautan portofolio." },
];
