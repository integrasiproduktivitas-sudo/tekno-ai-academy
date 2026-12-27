import { situs } from "@/config/site";

export type IsiPesan = {
  program?: string;
  profesi?: string;
  tim?: boolean;
  gratis?: boolean;
  /** Pertanyaan khusus, dipakai tombol "Tanya biaya" dan "Cek jadwal". */
  tanya?: "biaya" | "jadwal";
  /** Pesan utuh; mengabaikan isian lain. */
  pesan?: string;
};

export function tautanPesan(pesan: string) {
  return `${situs.whatsapp}?text=${encodeURIComponent(pesan)}`;
}

/** Tautan WhatsApp dengan pesan terisi. Nama program disebut bila ada. */
export function tautanWhatsApp({ program, profesi, tim, gratis, tanya, pesan }: IsiPesan = {}) {
  if (pesan) return tautanPesan(pesan);
  const salam = `Halo ${situs.nama}, `;
  if (gratis) return tautanPesan(`${salam}saya ingin ikut pelatihan gratis. Kapan jadwal terdekatnya?`);
  const kelas = program ? `program ${program}` : "program yang tersedia";
  if (tanya === "biaya") return tautanPesan(`${salam}berapa biaya ${kelas}?`);
  if (tanya === "jadwal") return tautanPesan(`${salam}kapan jadwal terdekat ${kelas}?`);
  const topik = tim
    ? " tentang pelatihan untuk tim perusahaan"
    : program
      ? ` tentang program ${program}`
      : " untuk memilih program";
  const diri = profesi ? ` Pekerjaan saya: ${profesi}.` : "";
  return tautanPesan(`${salam}saya ingin konsultasi gratis${topik}.${diri}`);
}

type Kuis = { profesi: string; tujuan: string; cara: string; program: string };

export function pesanKuis({ profesi, tujuan, cara, program }: Kuis) {
  return [
    `Halo ${situs.nama}, saya sudah mengisi kuis di website.`,
    `Pekerjaan: ${profesi}`,
    `Tujuan: ${tujuan}`,
    `Cara belajar: ${cara}`,
    `Program yang disarankan: ${program}`,
    "Boleh minta info biaya dan jadwalnya?",
  ].join("\n");
}
