export type IsianPenawaran = {
  nama: string;
  perusahaan: string;
  email: string;
  program: string[];
  peserta: string;
  format: string;
  kebutuhan: string;
};

export type GalatPenawaran = Partial<Record<keyof IsianPenawaran, string>>;

export const BATAS_KEBUTUHAN = 500;

export function bacaIsian(data: FormData): IsianPenawaran {
  const teks = (kunci: string) => String(data.get(kunci) ?? "").trim();
  return {
    nama: teks("nama"),
    perusahaan: teks("perusahaan"),
    email: teks("email"),
    program: data.getAll("program").map(String),
    peserta: teks("peserta"),
    format: teks("format"),
    kebutuhan: teks("kebutuhan"),
  };
}

export function periksaPenawaran(isi: IsianPenawaran): GalatPenawaran {
  const galat: GalatPenawaran = {};
  if (isi.nama.length < 2) galat.nama = "Tulis nama Anda.";
  if (isi.perusahaan.length < 2) galat.perusahaan = "Tulis nama perusahaan.";
  if (isi.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(isi.email))
    galat.email = "Periksa lagi alamat email, contohnya nama@perusahaan.com.";
  if (isi.program.length === 0) galat.program = "Pilih minimal satu, atau pilih Belum tahu.";
  if (!/^\d{1,5}$/.test(isi.peserta) || Number(isi.peserta) < 1)
    galat.peserta = "Tulis perkiraan jumlah peserta dengan angka, contohnya 15.";
  if (!isi.format) galat.format = "Pilih format pelatihan.";
  if (isi.kebutuhan.length > BATAS_KEBUTUHAN)
    galat.kebutuhan = `Ringkas menjadi paling banyak ${BATAS_KEBUTUHAN} huruf.`;
  return galat;
}

export function pesanPenawaran(isi: IsianPenawaran, namaSitus: string) {
  const baris = [
    `Nama: ${isi.nama}`,
    `Perusahaan: ${isi.perusahaan}`,
    `Program: ${isi.program.join(", ")}`,
    `Jumlah peserta: ${Number(isi.peserta)}`,
    `Format: ${isi.format}`,
  ];
  if (isi.email) baris.push(`Email: ${isi.email}`);
  if (isi.kebutuhan) baris.push(`Kebutuhan: ${isi.kebutuhan}`);
  return `Halo ${namaSitus}, saya ingin meminta penawaran pelatihan tim.\n\n${baris.join("\n")}`;
}
