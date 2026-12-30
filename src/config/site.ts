/**
 * Semua data kontak dan identitas situs ada di file ini.
 * Ubah di sini saja; seluruh halaman ikut berubah.
 */

/**
 * Penanda untuk data yang belum tersedia. Pengunjung tidak melihatnya:
 * halaman mengarahkan mereka untuk bertanya. Lihat daftarnya: npm run cek-isi
 */
export const PERLU_DIISI = "[PERLU DIISI]";

export const situs = {
  nama: "Tekno AI Academy",
  namaLengkap: "Tekno AI Academy by Link Productive",
  deskripsi:
    "Sekolah coding dan AI dari Link Productive untuk kerja dan bisnis. Belajar dari nol lewat proyek nyata, bersama mentor, online maupun offline.",
  /** Alamat utama situs (tanpa garis miring di akhir). */
  domain: "https://teknoai.linkproductive.com",

  whatsapp: "https://wa.me/628138298543",
  whatsappTampil: "+62 813-8298-543",
  email: "integrasiproduktivitas@gmail.com",
  /** Contoh: "Senin sampai Jumat, 09.00 sampai 17.00 WIB" */
  jamLayanan: PERLU_DIISI as string,

  kantor: [
    {
      kota: "Cilegon",
      alamat: "Office Business BBS III Blok B3 No 9, Cilegon, Banten",
    },
    {
      kota: "Yogyakarta",
      alamat: "Jl. Daradasih No. 28A, Patangpuluhan, Wirobrajan",
    },
  ],

  medsos: [
    { nama: "Instagram", url: "https://www.instagram.com/teknoai.academy/" },
    { nama: "TikTok", url: "https://www.tiktok.com/@teknoaibusinessacademy" },
    { nama: "YouTube", url: "https://www.youtube.com/@TeknoAIBusinessAcademy" },
  ],

  induk: {
    nama: "Link Productive",
    badanHukum: "PT Integrasi Produktivitas Indonesia",
    url: "https://www.linkproductive.com",
  },

  menu: [
    { label: "Beranda", href: "/" },
    { label: "Program", href: "/program" },
    { label: "Panduan AI", href: "/panduan-ai" },
    { label: "Karier", href: "/karier" },
    { label: "Karya", href: "/karya" },
    { label: "Alumni", href: "/alumni" },
    { label: "Perusahaan", href: "/perusahaan" },
    { label: "Tentang", href: "/tentang" },
    { label: "Kontak", href: "/kontak" },
  ],
} as const;

export const sudahDiisi = (nilai: string) => !nilai.includes(PERLU_DIISI);

/** Domain yang sudah valid, atau undefined selama belum diisi. */
export const domainSitus = situs.domain.startsWith("https://")
  ? situs.domain
  : undefined;
