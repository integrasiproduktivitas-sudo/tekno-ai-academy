/**
 * Tempat alumni bekerja dan magang, sesuai data di alumni.ts.
 * Logo: public/logo/tempat-kerja/<logo>.webp (480 x 210).
 * Tanpa logo, namanya tetap tampil sebagai tulisan.
 */
export type TempatKerja = { nama: string; logo?: string };

export const tempatBekerja: TempatKerja[] = [
  { nama: "BCA", logo: "bca" },
  { nama: "CIMB Niaga", logo: "cimb-niaga" },
  { nama: "Bank Syariah Indonesia", logo: "bsi" },
  { nama: "Lintasarta", logo: "lintasarta" },
  { nama: "Jasa Raharja", logo: "jasa-raharja" },
  { nama: "Badan Pusat Statistik", logo: "bps" },
  { nama: "Badan Gizi Nasional", logo: "badan-gizi-nasional" },
  { nama: "Mayora Indah", logo: "mayora" },
  { nama: "Shopee Xpress", logo: "shopee" },
  { nama: "KMK Global Sports", logo: "kmk" },
  { nama: "MyRobin.id", logo: "myrobin" },
  { nama: "Satyalaksana Sangkala Adikarim Perkasa", logo: "satyalaksana" },
  { nama: "Ningbo Borine Electric Appliance", logo: "borine" },
  { nama: "Politeknik Krakatau", logo: "politeknik-krakatau" },
  { nama: "Parkland World Indonesia" },
  { nama: "Tiga Putra Raja Banten" },
  { nama: "Sabatani Global Solusindo" },
  { nama: "Mempeng Pilar Kreasi" },
  { nama: "Up Partner Venture Studio" },
];

export const tempatMagang: TempatKerja[] = [
  { nama: "Bank Indonesia", logo: "bank-indonesia" },
  { nama: "Kementerian Kelautan dan Perikanan", logo: "kkp" },
  { nama: "Asahimas Flat Glass", logo: "asahimas" },
];
