/**
 * Merek dalam ekosistem Link Productive, tampil di halaman Karier.
 * Sumber: linkproductive.com/ekosistem. Logo: public/logo/ekosistem/<id>.webp
 */
export type Merek = { id: string; nama: string; bidang: string };

export const kelompokEkosistem: { judul: string; merek: Merek[] }[] = [
  {
    judul: "Konsultasi dan teknologi",
    merek: [
      { id: "link-code", nama: "Link Code", bidang: "Website, software, IoT, dan AI" },
      { id: "brand-siap", nama: "Brand Siap", bidang: "Merek dan pemasaran digital" },
      { id: "standara-consulting", nama: "Standara Consulting", bidang: "Standar, mutu, dan produktivitas" },
      { id: "impact-share", nama: "Impact Share", bidang: "CSR, pemetaan sosial, dan ukur dampak" },
    ],
  },
  {
    judul: "Usaha dan pendanaan",
    merek: [
      { id: "rata-coffee", nama: "Rata Coffee", bidang: "Kedai kopi" },
      { id: "snapp-frame", nama: "Snapp.frame", bidang: "Studio photobox" },
      { id: "pelataran-umkm", nama: "Pelataran UMKM", bidang: "Etalase produk UMKM" },
      { id: "daurly", nama: "Daurly", bidang: "Produk daur ulang" },
      { id: "tautkasih", nama: "Tautkasih", bidang: "Wedding organizer" },
      { id: "link-productive-capital", nama: "Link Productive Capital", bidang: "Pengelola pendanaan" },
      { id: "lp-inkubator-bisnis", nama: "LP Inkubator Bisnis", bidang: "Pendampingan UMKM dan startup" },
    ],
  },
  {
    judul: "Pelatihan dan pendampingan",
    merek: [
      { id: "cuan-creator", nama: "Cuan Creator Academy", bidang: "Pelatihan pemasaran digital" },
      { id: "bisapreneur", nama: "Bisapreneur Academy", bidang: "Pelatihan bisnis dan UMKM" },
      { id: "productive-bean", nama: "Productive Bean Academy", bidang: "Pelatihan barista dan bisnis kopi" },
      { id: "green-productive", nama: "Green Productive Academy", bidang: "Pelatihan teknologi hijau" },
      { id: "mental-bertumbuh", nama: "Mental Bertumbuh Academy", bidang: "Pelatihan kesehatan mental" },
      { id: "lp-career-ready", nama: "LP Career Ready", bidang: "Persiapan masuk dunia kerja" },
      { id: "lp-academic-partner", nama: "LP Academic Partner", bidang: "Pendampingan tugas akhir" },
      { id: "teman-pensiun", nama: "Teman Pensiun", bidang: "Persiapan pensiun karyawan" },
    ],
  },
];
