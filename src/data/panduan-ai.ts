import type { SlugProgram } from "./program";

/**
 * PANDUAN AI
 * Panduan umum, bukan daftar alat resmi di kelas. Jangan menulis harga atau
 * angka penghematan waktu: keduanya cepat berubah dan perlu sumber.
 */
export type TugasAi = { id: string; tugas: string; bantuan: string; alat: string[]; contoh: string };

export const tugasAi: TugasAi[] = [
  {
    id: "menulis",
    tugas: "Menulis email, surat, dan laporan",
    bantuan: "Mengubah poin singkat menjadi tulisan rapi, memperbaiki bahasa, dan menyesuaikan nada.",
    alat: ["ChatGPT", "Claude", "Gemini"],
    contoh: "Tulis email ke pemasok tentang barang yang terlambat 3 hari. Nada sopan tetapi tegas, minta tanggal kirim yang pasti, paling banyak 100 kata.",
  },
  {
    id: "merangkum",
    tugas: "Merangkum rapat dan dokumen panjang",
    bantuan: "Mencari keputusan, tugas, dan batas waktu dari catatan rapat, kontrak, atau SOP.",
    alat: ["NotebookLM", "ChatGPT", "Claude"],
    contoh: "Rangkum catatan rapat ini menjadi tiga bagian: keputusan, tugas beserta penanggung jawabnya, dan hal yang belum selesai. Jangan menambah hal yang tidak ada di catatan.",
  },
  {
    id: "data",
    tugas: "Membaca data dan membuat rumus",
    bantuan: "Membuat rumus Excel, menemukan pola penjualan, dan menjelaskan isi tabel dengan bahasa biasa.",
    alat: ["Copilot di Excel", "Gemini di Google Sheets", "ChatGPT"],
    contoh: "Kolom A berisi tanggal, B nama produk, C jumlah terjual. Buatkan rumus Excel untuk total penjualan tiap produk bulan ini, lalu jelaskan cara kerjanya.",
  },
  {
    id: "riset",
    tugas: "Mencari informasi dan membandingkan pilihan",
    bantuan: "Mengumpulkan jawaban dari web beserta tautan sumbernya, supaya bisa Anda periksa.",
    alat: ["Perplexity", "Gemini", "ChatGPT"],
    contoh: "Bandingkan tiga jenis kemasan untuk kue basah dari sisi daya tahan dan kemudahan dicetak. Tampilkan dalam tabel dan sertakan sumbernya.",
  },
  {
    id: "desain",
    tugas: "Membuat presentasi dan materi promosi",
    bantuan: "Menyiapkan kerangka slide, rancangan poster, dan pilihan teks promosi.",
    alat: ["Canva", "Gamma"],
    contoh: "Buat kerangka presentasi 6 slide tentang hasil penjualan triwulan ini untuk pimpinan. Satu pesan utama per slide, dan tandai slide yang butuh grafik.",
  },
  {
    id: "video",
    tugas: "Membuat dan menyunting video",
    bantuan: "Menyusun naskah, membuat subtitle otomatis, merapikan suara, dan memotong rekaman.",
    alat: ["CapCut", "Canva", "Descript"],
    contoh: "Buat naskah video promosi 30 detik untuk kedai kopi. Bagi menjadi pembuka, isi, dan ajakan. Tulis juga gambar yang perlu direkam di tiap bagian.",
  },
  {
    id: "website",
    tugas: "Membuat website dan menulis kode",
    bantuan: "Menulis potongan kode, menjelaskan pesan galat, dan memeriksa hasil kerja Anda.",
    alat: ["GitHub Copilot", "Cursor", "Claude"],
    contoh: "Buat bagian daftar menu untuk website toko kue dengan HTML dan CSS. Harus rapi di HP. Jelaskan tiap bagian kodenya untuk pemula.",
  },
  {
    id: "iot",
    tugas: "Merancang perangkat IoT dan dashboard",
    bantuan: "Menjelaskan rangkaian, menulis kode sensor, dan menyusun halaman untuk memantau datanya.",
    alat: ["ChatGPT", "Claude", "GitHub Copilot"],
    contoh: "Saya ingin memantau suhu ruangan dengan ESP32 dan sensor DHT22. Sebutkan komponennya, langkah merangkai, dan kode untuk mengirim data ke website. Jelaskan untuk pemula.",
  },
  {
    id: "otomatis",
    tugas: "Mengotomatiskan pekerjaan berulang",
    bantuan: "Menghubungkan aplikasi, misalnya isian form langsung masuk ke tabel dan mengirim pemberitahuan.",
    alat: ["Zapier", "Make", "n8n"],
    contoh: "Setiap minggu saya menyalin pesanan dari form ke tabel, lalu mengabari bagian gudang. Uraikan langkahnya dan tunjukkan mana yang bisa berjalan otomatis.",
  },
];

export const bagianPerintah = [
  { nama: "Konteks", isi: "Saya admin di toko bahan bangunan." },
  { nama: "Tugas", isi: "Buat balasan untuk pelanggan yang menanyakan stok semen." },
  { nama: "Bahan", isi: "Stok datang lagi hari Kamis. Pemesanan bisa lewat WhatsApp." },
  { nama: "Bentuk hasil", isi: "Dua kalimat, ramah, tanpa istilah teknis." },
];

export const aiPerBagian: { bagian: string; isi: string; program: SlugProgram }[] = [
  { bagian: "Admin dan HR", isi: "Notulen, SOP, deskripsi pekerjaan, dan daftar pertanyaan wawancara.", program: "ai-for-office-administration" },
  { bagian: "Finance dan purchasing", isi: "Ringkasan arus kas, pengecekan rumus, dan perbandingan penawaran vendor.", program: "ai-for-office-administration" },
  { bagian: "Produksi, PPIC, dan maintenance", isi: "Rencana produksi, ringkasan laporan harian, dan jadwal perawatan mesin.", program: "ai-industry-smart-manufacturing" },
  { bagian: "QC dan HSE", isi: "Checklist inspeksi, pengelompokan temuan cacat, dan konsep analisis risiko kerja.", program: "ai-industry-smart-manufacturing" },
  { bagian: "Pemilik usaha dan freelancer", isi: "Teks promosi, balasan pelanggan, proposal, dan pembacaan data penjualan.", program: "ai-business-productivity" },
  { bagian: "Calon web developer", isi: "Kerangka halaman, penjelasan kode, dan pencarian penyebab galat.", program: "web-developer-for-business" },
];

export const pakaiAman = [
  { judul: "Periksa hasilnya", isi: "AI bisa salah dengan nada meyakinkan. Cek angka, nama, aturan, dan sumber sebelum dipakai." },
  { judul: "Jaga data rahasia", isi: "Jangan masukkan kata sandi, data pelanggan, gaji, atau dokumen rahasia tanpa izin perusahaan." },
  { judul: "Keputusan tetap di tangan Anda", isi: "Untuk hukum, keuangan, dan keselamatan kerja, minta orang yang berwenang memeriksanya." },
];
