import type { StaticImageData } from "next/image";
import fotoKantor from "../../public/foto/latihan-kantor.jpg";
import fotoBesar from "../../public/foto/kelas-besar.jpg";
import fotoMeja from "../../public/foto/kelas-proyek.jpg";
import fotoMandiri from "../../public/foto/latihan-mandiri.jpg";
import fotoPraktik from "../../public/foto/praktik-di-kelas.jpg";
import fotoPamerMeja from "../../public/foto/pameran-meja.jpg";
import fotoPamerRobot from "../../public/foto/pameran-robot.jpg";
import fotoPamerSensor from "../../public/foto/pameran-sensor.jpg";
import fotoRuang from "../../public/foto/ruang-praktik.jpg";
import fotoDiskusi from "../../public/foto/diskusi-tim.jpg";
import fotoKelas from "../../public/foto/kelas-laptop.jpg";
import fotoMentor from "../../public/foto/sesi-mentor.jpg";
import fotoWebsite from "../../public/foto/praktik-website.jpg";
import { PERLU_DIISI } from "@/config/site";
import type { Faq } from "./faq";

export type SlugProgram =
  | "ai-business-productivity"
  | "web-developer-for-business"
  | "ai-for-office-administration"
  | "ai-industry-smart-manufacturing";

export type FormatBelajar = "online" | "offline";

export type Program = {
  slug: SlugProgram;
  nama: string;
  /** Satu kalimat: apa yang bisa dikerjakan setelah belajar. */
  janji: string;
  ringkasan: string;
  untuk: string[];
  /** Melanjutkan kalimat "Program ini cocok bila Anda ...". */
  cocokBila: string[];
  materi: { judul: string; isi: string }[];
  /** Hasil kerja yang dibuat selama belajar. */
  hasil: string[];
  faq: Faq[];
  foto: { src: StaticImageData; alt: string };
  /** Bahan yang diterima peserta. */
  didapat: string[];
  /** Tiga foto suasana kelas dan kegiatan. */
  galeri: { src: StaticImageData; alt: string }[];
  format: FormatBelajar[];
  biaya: string;
  durasi: string;
  jadwal: string;
  mentor: string;
};

export const daftarProgram: Program[] = [
  {
    slug: "ai-business-productivity",
    nama: "AI Business Productivity Class",
    janji: "Pakai AI untuk pekerjaan yang Anda ulang setiap hari.",
    ringkasan:
      "Mulai dari cara menulis perintah yang jelas, lalu praktik membuat laporan, presentasi, dokumen usaha, dan membaca data sederhana. Tidak perlu bisa coding.",
    untuk: ["Karyawan", "Pemilik usaha", "Freelancer"],
    cocokBila: [
      "sering menulis email, laporan, atau notulen",
      "menjalankan usaha dan mengurus administrasinya sendiri",
      "ingin mulai memakai AI, tetapi belum tahu dari mana",
    ],
    materi: [
      { judul: "ChatGPT untuk kerja harian", isi: "Menulis perintah yang jelas untuk menyusun ide, membuat email, dan merangkum informasi." },
      { judul: "Laporan dan notulen", isi: "Mengubah catatan mentah menjadi laporan kerja, notulen rapat, dan ringkasan data." },
      { judul: "Presentasi dan desain", isi: "Menyiapkan slide, infografis, dan materi promosi sederhana dengan alat AI." },
      { judul: "Video dengan AI", isi: "Menyusun naskah, subtitle, dan suntingan video promosi dengan bantuan AI." },
      { judul: "Administrasi bisnis", isi: "Membuat dokumen, menyusun SOP, dan mengurus administrasi pelanggan." },
      { judul: "Analisis data sederhana", isi: "Membaca data penjualan dan mengambil kesimpulan yang bisa dipakai." },
      { judul: "Alur kerja dengan AI", isi: "Memasang AI ke dalam rutinitas kerja, untuk diri sendiri atau tim." },
    ],
    hasil: [
      "Kumpulan perintah AI untuk pekerjaan rutin Anda",
      "Laporan atau notulen yang disusun dengan bantuan AI",
      "Presentasi atau materi promosi sederhana",
    ],
    faq: [
      { tanya: "Apakah harus bisa coding?", jawab: "Tidak. Program ini disusun untuk pemula tanpa latar belakang IT." },
      { tanya: "Apa bedanya dengan AI for Office & Administration?", jawab: "Program ini membahas pekerjaan umum dan kebutuhan usaha. AI for Office & Administration masuk lebih dalam ke tugas HR, finance, dan purchasing." },
    ],
    foto: { src: fotoKelas, alt: "Peserta mengikuti kelas dengan laptop di sekeliling meja, di depan layar presentasi" },
    didapat: [
      "Template prompt AI siap pakai",
      "Modul belajar digital",
      "Daftar alat AI yang disarankan",
      "Grup konsultasi dan jejaring",
    ],
    galeri: [
      { src: fotoDiskusi, alt: "Peserta berdiskusi di sekeliling meja kelas" },
      { src: fotoPraktik, alt: "Peserta bekerja dengan laptop di satu meja" },
      { src: fotoRuang, alt: "Peserta mengerjakan latihan di laptop" },
    ],
    format: ["online", "offline"],
    biaya: PERLU_DIISI,
    durasi: PERLU_DIISI,
    jadwal: PERLU_DIISI,
    mentor: PERLU_DIISI,
  },
  {
    slug: "web-developer-for-business",
    nama: "Web Developer for Business",
    janji: "Bangun website bisnis dari halaman kosong sampai tayang.",
    ringkasan:
      "Belajar bertahap: menyusun halaman, dasar UI/UX, landing page promosi, sampai menambahkan fitur AI dan menampilkan data perangkat IoT. Website buatan Anda menjadi portofolio.",
    untuk: ["Calon web developer", "Mahasiswa", "Pemilik usaha"],
    cocokBila: [
      "ingin belajar membuat website dari dasar",
      "butuh proyek nyata untuk mengisi portofolio",
      "punya usaha dan ingin mengelola website sendiri",
    ],
    materi: [
      { judul: "Website bisnis", isi: "Menyusun struktur, tampilan halaman, dan navigasi, lalu mengelola website sederhana." },
      { judul: "Landing page", isi: "Membuat halaman promosi dengan satu tujuan yang jelas, misalnya penjualan atau pengumpulan kontak." },
      { judul: "Dasar UI/UX", isi: "Membuat halaman yang nyaman dipakai dan mudah dipahami pengunjung." },
      { judul: "Integrasi WhatsApp dan marketplace", isi: "Menghubungkan website ke WhatsApp bisnis, marketplace, dan media sosial." },
      { judul: "Website berbasis AI", isi: "Memakai AI untuk membantu menulis kode dan menambahkan fitur AI, misalnya asisten tanya jawab." },
      { judul: "Website dan IoT", isi: "Menampilkan data sensor atau perangkat di halaman web yang mudah dibaca." },
      { judul: "Website untuk branding", isi: "Memakai website untuk memperkuat identitas usaha dan kepercayaan pelanggan." },
      { judul: "Proyek portofolio", isi: "Mengerjakan satu website sendiri, dari rancangan sampai tayang." },
    ],
    hasil: [
      "Website bisnis sederhana yang sudah tayang",
      "Landing page untuk promosi",
      "Portofolio yang bisa Anda tunjukkan ke klien atau perusahaan",
    ],
    faq: [
      { tanya: "Saya belum pernah menulis kode. Bisa mengikuti?", jawab: "Bisa. Materi dimulai dari dasar dan naik bertahap sampai website tayang." },
      { tanya: "Boleh mengerjakan website untuk usaha saya sendiri?", jawab: "Boleh. Proyeknya bisa dipakai untuk portofolio pribadi maupun kebutuhan usaha." },
    ],
    foto: { src: fotoWebsite, alt: "Peserta membuka halaman website di laptop saat sesi praktik" },
    didapat: [
      "Kode sumber proyek website",
      "Template landing page",
      "Pendampingan proyek",
      "Grup diskusi dan jejaring",
    ],
    galeri: [
      { src: fotoBesar, alt: "Peserta belajar bersama di beberapa meja" },
      { src: fotoMeja, alt: "Peserta duduk berhadapan dan bekerja dengan laptop" },
      { src: fotoPamerMeja, alt: "Portofolio website ditampilkan di layar stan Link Productive saat pameran" },
    ],
    format: ["online", "offline"],
    biaya: PERLU_DIISI,
    durasi: PERLU_DIISI,
    jadwal: PERLU_DIISI,
    mentor: PERLU_DIISI,
  },
  {
    slug: "ai-for-office-administration",
    nama: "AI for Office & Administration",
    janji: "Rapikan dokumen, laporan, dan data kantor dengan bantuan AI.",
    ringkasan:
      "Latihannya mengikuti pekerjaan tiap bagian di kantor, jadi Anda berlatih dengan jenis dokumen yang memang Anda pakai. Tidak perlu latar belakang IT.",
    untuk: ["Admin", "HR", "Finance", "Purchasing"],
    cocokBila: [
      "mengurus dokumen dan laporan rutin di kantor",
      "bekerja di HR, finance, purchasing, atau administrasi",
      "ingin mengurangi pekerjaan salin-tempel yang berulang",
    ],
    materi: [
      { judul: "Administrasi kantor", isi: "Membuat dokumen, email, notulen, dan SOP, serta mengelola data sederhana." },
      { judul: "Laporan rutin", isi: "Menyusun laporan harian dan mingguan dengan format yang rapi dan konsisten." },
      { judul: "HR dan rekrutmen", isi: "Menulis deskripsi pekerjaan, membantu menyaring CV, dan menyusun KPI." },
      { judul: "Purchasing dan pengadaan", isi: "Membandingkan vendor, mengelola data pembelian, dan menyiapkan dokumen pengadaan." },
      { judul: "Finance dan anggaran", isi: "Mencatat keuangan sederhana, menyusun anggaran, dan membaca arus kas." },
      { judul: "Alur kerja modern", isi: "Mengenal alat AI dan otomasi untuk pekerjaan yang berulang." },
    ],
    hasil: [
      "Template laporan rutin untuk bagian Anda",
      "Dokumen kerja seperti notulen, SOP, atau deskripsi pekerjaan",
      "Alur kerja sederhana yang mengurangi langkah manual",
    ],
    faq: [
      { tanya: "Apakah perlu latar belakang IT?", jawab: "Tidak. Materi disusun untuk staf non-teknis dan tidak membutuhkan coding." },
      { tanya: "Saya bekerja di satu bagian saja. Apakah semua materi relevan?", jawab: "Anda mengenal semua materi, lalu bisa berfokus pada contoh dari bagian Anda. Ceritakan pekerjaan Anda saat konsultasi." },
    ],
    foto: { src: fotoKantor, alt: "Peserta berlatih dengan laptop di meja bersama" },
    didapat: [
      "Template prompt AI untuk pekerjaan kantor",
      "Modul belajar digital",
      "Daftar alat AI yang disarankan",
      "Grup konsultasi dan jejaring",
    ],
    galeri: [
      { src: fotoMandiri, alt: "Peserta berlatih dengan laptop" },
      { src: fotoWebsite, alt: "Peserta mengerjakan latihan bersama di satu meja" },
      { src: fotoPraktik, alt: "Peserta bekerja dengan laptop di satu meja" },
    ],
    format: ["online", "offline"],
    biaya: PERLU_DIISI,
    durasi: PERLU_DIISI,
    jadwal: PERLU_DIISI,
    mentor: PERLU_DIISI,
  },
  {
    slug: "ai-industry-smart-manufacturing",
    nama: "AI Industry & Smart Manufacturing",
    janji: "Baca data pabrik dan ubah menjadi keputusan di lapangan.",
    ringkasan:
      "Studi kasus dari lantai produksi: perencanaan, pemeriksaan mutu, perawatan mesin, dan keselamatan kerja. Materi disusun untuk yang bukan programmer.",
    untuk: ["Produksi", "PPIC", "QC", "HSE", "Maintenance"],
    cocokBila: [
      "bekerja di produksi, PPIC, QC, HSE, atau maintenance",
      "sudah punya data operasional, tetapi belum banyak memakainya",
      "sedang menyiapkan digitalisasi di pabrik",
    ],
    materi: [
      { judul: "Produksi dan PPIC", isi: "Membuat perkiraan produksi, merencanakan kapasitas, dan memantau target." },
      { judul: "Quality control", isi: "Memakai checklist inspeksi digital dan menganalisis cacat produk." },
      { judul: "Perawatan mesin", isi: "Memahami perawatan prediktif: memantau kondisi mesin dan mengatur jadwalnya." },
      { judul: "Supply chain dan logistik", isi: "Memperkirakan kebutuhan barang, mengelola persediaan, dan memantau distribusi." },
      { judul: "HSE", isi: "Mengenali risiko, mencatat inspeksi keselamatan, dan memantau insiden." },
      { judul: "Dashboard industri", isi: "Menampilkan data produksi, mutu, dan keselamatan agar mudah dibaca." },
    ],
    hasil: [
      "Rancangan dashboard untuk data operasional",
      "Checklist inspeksi digital",
      "Analisis studi kasus dari lini kerja Anda",
    ],
    faq: [
      { tanya: "Apakah harus bisa pemrograman?", jawab: "Tidak. Materi dijelaskan untuk peserta yang bukan programmer." },
      { tanya: "Bisa diikuti satu tim dari perusahaan?", jawab: "Bisa. Ceritakan jumlah peserta dan bagian yang ingin dilatih lewat WhatsApp." },
    ],
    foto: { src: fotoMentor, alt: "Peserta menyimak penjelasan mentor di ruang kelas dengan layar presentasi" },
    didapat: [
      "Template dashboard industri",
      "Studi kasus smart manufacturing",
      "Modul belajar digital",
      "Grup konsultasi penerapan AI",
    ],
    galeri: [
      { src: fotoPamerSensor, alt: "Dua orang melihat demo sensor mesin di pameran Manufacturing Indonesia Series 2026" },
      { src: fotoPamerRobot, alt: "Lengan robot yang dipamerkan di Manufacturing Indonesia Series 2026" },
      { src: fotoDiskusi, alt: "Peserta berdiskusi di sekeliling meja kelas" },
    ],
    format: ["online", "offline"],
    biaya: PERLU_DIISI,
    durasi: PERLU_DIISI,
    jadwal: PERLU_DIISI,
    mentor: PERLU_DIISI,
  },
];

export function ambilProgram(slug: string): Program | undefined {
  return daftarProgram.find((p) => p.slug === slug);
}
