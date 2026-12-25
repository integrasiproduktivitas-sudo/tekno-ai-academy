import { situs } from "@/config/site";

type Isi = { program?: string; profesi?: string; tim?: boolean; gratis?: boolean };

export function tautanPesan(pesan: string) {
  return `${situs.whatsapp}?text=${encodeURIComponent(pesan)}`;
}

/** Tautan WhatsApp dengan pesan terisi. Nama program disebut bila ada. */
export function tautanWhatsApp({ program, profesi, tim, gratis }: Isi = {}) {
  if (gratis) return tautanPesan(`Halo ${situs.nama}, saya ingin ikut pelatihan gratis. Kapan jadwal terdekatnya?`);
  const topik = tim
    ? " tentang pelatihan untuk tim perusahaan"
    : program
      ? ` tentang program ${program}`
      : " untuk memilih program";
  const diri = profesi ? ` Pekerjaan saya: ${profesi}.` : "";
  return tautanPesan(`Halo ${situs.nama}, saya ingin konsultasi gratis${topik}.${diri}`);
}
