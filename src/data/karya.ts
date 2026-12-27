/**
 * Karya web dan sistem peserta bersama Link Code.
 * Sumber: linkproductive.com/link-code (portofolio) dan linkproductive.com/investasi.
 * Gambar: public/karya/<id>.webp (1000 x 524).
 * `url` hanya untuk website yang sudah dicek aktif.
 */
export type Karya = {
  id: string;
  nama: string;
  jenis: string;
  /** Satu kalimat: apa gunanya. */
  guna: string;
  /** Bagian yang dibuat. */
  isi?: string[];
  url?: string;
  tampilDiBeranda?: boolean;
};

/** Untuk UMKM, koperasi, sekolah, organisasi, dan perusahaan. */
export const karyaUtama: Karya[] = [
  {
    id: "koperasi-merah-putih",
    nama: "Koperasi Merah Putih Cilegon",
    jenis: "Website dan sistem koperasi",
    guna: "Warga bisa mencari koperasi di kelurahannya, dan produk UMKM anggota punya tempat berjualan.",
    isi: ["Direktori 43 koperasi kelurahan", "Katalog produk anggota", "Transaksi digital", "Pencatatan keuangan"],
    tampilDiBeranda: true,
  },
  {
    id: "khumkhum",
    nama: "KhumKhum",
    jenis: "Sistem produksi dan stok",
    guna: "Pembuat camilan jamur ini bisa melacak stok dan asal bahan setiap batch dari satu tempat.",
    isi: ["Penerimaan dan penilaian mutu jamur", "Jadwal dan hasil produksi", "Gudang bahan dan produk jadi", "Pesanan dan pengiriman"],
    tampilDiBeranda: true,
  },
  {
    id: "smkn-1-cilegon",
    nama: "SMK Negeri 1 Cilegon",
    jenis: "Sistem seleksi siswa",
    guna: "Seleksi Kelas Industri Rekayasa Perangkat Lunak berjalan daring, dan nilainya tersusun otomatis.",
    isi: ["Pendaftaran dan unggah dokumen", "Tes lewat komputer", "Catatan wawancara", "Pemetaan talenta dan peringkat"],
    tampilDiBeranda: true,
  },
  {
    id: "pratama-galuh-perkasa",
    nama: "PT Pratama Galuh Perkasa",
    jenis: "Website perusahaan dan sistem SDM",
    guna: "Perusahaan logistik ini mengurus karyawan dan permintaan pelanggan dalam satu sistem.",
    isi: ["Lowongan dan rekrutmen", "Absensi dan penggajian", "Penilaian kinerja", "Formulir permintaan penawaran"],
  },
  {
    id: "rata-coffee",
    nama: "Rata Coffee",
    jenis: "Website, kasir, dan sistem kafe",
    guna: "Pemilik memantau penjualan, stok, dan produksi kafe dalam satu laporan.",
    isi: ["Website menu dan galeri", "Kasir digital", "Stok dan produksi", "Laporan bisnis"],
    tampilDiBeranda: true,
  },
  {
    id: "tani-merdeka",
    nama: "Tani Merdeka",
    jenis: "Portal petani dan koperasi",
    guna: "Petani mendaftar sebagai anggota dan membaca informasi tani di satu alamat.",
    isi: ["Pendaftaran anggota", "Berita dan program", "Harga dan hasil tani", "Panduan penggunaan"],
  },
  {
    id: "pkk-pulomerak",
    nama: "TP PKK Kecamatan Pulomerak",
    jenis: "Portal organisasi",
    guna: "Program dan kegiatan PKK terdokumentasi dan mudah dilihat warga.",
    isi: ["Profil organisasi", "Program dan inovasi", "Berita dan galeri", "Data penduduk"],
  },
];

/** Website toko dan restoran. */
export const karyaToko: Karya[] = [
  {
    id: "pelataran-umkm",
    nama: "Pelataran UMKM",
    jenis: "Lokapasar",
    guna: "Mencari produk dan toko UMKM, melihat promo, lalu belanja lewat keranjang.",
    url: "https://pelataranumkm.linkproductive.com",
    tampilDiBeranda: true,
  },
  {
    id: "daurly",
    nama: "Daurly",
    jenis: "Lokapasar daur ulang",
    guna: "Katalog produk daur ulang, edukasi lingkungan, dan layanan pelanggan berbasis AI.",
    url: "https://daurly.linkproductive.com",
    tampilDiBeranda: true,
  },
  {
    id: "resto-duniawi",
    nama: "RestoDuniawi",
    jenis: "Restoran",
    guna: "Menu digital, pesanan, dan reservasi meja, dengan dasbor untuk pengelola.",
  },
];

/** Rancangan platform sesuai alur kerja industri dan lembaga. */
export const karyaIndustri: (Karya & { untuk: string })[] = [
  { id: "pama-smart-mining", nama: "PAMA Smart Mining", untuk: "PT Pamapersada Nusantara", jenis: "Pemantauan tambang", guna: "Produksi, armada, bahan bakar, kinerja operator, dan peringatan keselamatan dengan kamera AI." },
  { id: "kpp-smart-hauling", nama: "KPP Smart Hauling", untuk: "PT Kalimantan Prima Persada", jenis: "Pengangkutan batu bara", guna: "Posisi unit, ritase, muatan, kondisi ban dan jalan, serta data operator." },
  { id: "smart-fleet", nama: "Smart Fleet", untuk: "UD Trucks", jenis: "Armada niaga", guna: "Prospek penjualan, posisi armada, jadwal servis, dan suku cadang." },
  { id: "finatra", nama: "FINATRA", untuk: "FIF Group", jenis: "Pembiayaan UMKM", guna: "Alur dari prospek sampai pencairan, penilaian kredit, serta kinerja mitra dan cabang." },
  { id: "ahm-smart-factory", nama: "AHM Smart Factory", untuk: "PT Astra Honda Motor", jenis: "Operasional pabrik", guna: "Pemetaan tantangan produksi, modul smart factory, dan laporan operasional." },
  { id: "compliance-guard", nama: "Compliance Guard", untuk: "BPJS Kesehatan", jenis: "Pengawasan kepatuhan", guna: "Enam modul pengawasan pemberi kerja, deteksi risiko, peringatan dini, dan jejak audit." },
];

/** Website dan platform lainnya. Gambarnya di public/karya/<id>.webp. */
export const karyaLain: { id: string; nama: string; guna: string; url?: string; hanyaLogo?: boolean }[] = [
  { id: "snapp-frame", nama: "Snapp.frame", guna: "Info studio photobox di Cilegon, contoh hasil, dan pemesanan jadwal.", url: "https://snappframe.linkproductive.com" },
  { id: "cuan-creator", nama: "Cuan Creator Academy", guna: "Info kelas pemasaran digital, karya peserta, dan alur pendaftaran.", url: "https://cuancreator.linkproductive.com" },
  { id: "green-productive", nama: "Green Productive Academy", guna: "Peta profesi hijau dan info pelatihan teknologi hijau.", url: "https://greenproductive.linkproductive.com" },
  { id: "mental-bertumbuh", nama: "Mental Bertumbuh Academy", guna: "Info kelas kesehatan mental dan pengembangan diri untuk anak muda.", url: "https://mentalbertumbuh.linkproductive.com" },
  { id: "tautkasih", nama: "Tautkasih", guna: "Paket, layanan, dan galeri wedding organizer di Cilegon dan Banten.", url: "https://tautkasih.linkproductive.com" },
  // hanyaLogo: ganti gambarnya dengan tampilan layar, lalu hapus tanda ini.
  { id: "lp-academic-partner", nama: "LP Academic Partner", guna: "Info layanan pendampingan tugas akhir.", url: "https://academic.linkproductive.com", hanyaLogo: true },
  { id: "lp-career-ready", nama: "LP Career Ready", guna: "Info program persiapan masuk dunia kerja.", url: "https://careerready.linkproductive.com", hanyaLogo: true },
  { id: "mangrove-link", nama: "Mangrove Link", guna: "Pemantauan proyek penanaman mangrove dan dampak sosialnya, terbuka untuk semua pihak." },
  { id: "smart-productive", nama: "Smart Productive LinkPro", guna: "Dasbor produktivitas dan kalkulator waktu henti mesin untuk lini produksi." },
  { id: "linkpro-media", nama: "LinkPro Media", guna: "Portal berita dengan kategori, pencarian, simpan artikel, dan mode gelap." },
  { id: "sunflowers-accessories", nama: "Sunflower’s Accessories", guna: "Galeri aksesori buatan tangan yang nyaman dibuka di HP." },
  { id: "resika-aroma-nusantara", nama: "Resika Aroma Nusantara", guna: "Profil usaha parfum laundry, testimoni, dan pemesanan." },
  { id: "anadeva-batik", nama: "Anadeva Batik", guna: "Katalog batik, cerita di balik motif, dan pemesanan." },
  { id: "batique-batik", nama: "Batique Batik", guna: "Katalog, pemesanan, dan materi belajar membatik." },
  { id: "productive-bean", nama: "Productive Bean Academy", guna: "Info kelas barista, pendaftaran daring, dan data peserta. Dulu bernama Baristara Academy." },
  { id: "bisapreneur", nama: "BisaPreneur Academy", guna: "Info kelas wirausaha, dengan dasbor peserta dan alumni." },
  { id: "keniken-wedang-djawa", nama: "Keniken Wedang Djawa", guna: "Info minuman rempah, profil usaha, dan testimoni." },
  { id: "keranjang-janganan", nama: "Keranjang Janganan Jogja", guna: "Katalog sayur, buah, dan olahan pangan lokal." },
  { id: "merawang-farm", nama: "Merawang Farm", guna: "Katalog ayam dan telur kampung, dengan kontak pemesanan." },
  { id: "sadermo", nama: "Sadermo Cetak & Sablon", guna: "Layanan cetak dan sablon, contoh hasil, dan pemesanan." },
  { id: "seserahan-manten", nama: "Seserahan Manten", guna: "Galeri hantaran pernikahan, testimoni, dan pemesanan." },
];

export const jumlahKarya = karyaUtama.length + karyaToko.length + karyaIndustri.length + karyaLain.length;
