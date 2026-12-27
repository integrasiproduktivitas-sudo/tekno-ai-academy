# Tekno AI Academy

Website Tekno AI Academy, bagian dari ekosistem Link Productive.

| Ingin mengubah | Buka file |
|---|---|
| WhatsApp, email, alamat, medsos, domain, menu | `src/config/site.ts` |
| Program, biaya, durasi, jadwal, mentor | `src/data/program.ts` |
| Kuis "Program mana yang cocok" (pekerjaan, tujuan, saran program) | `src/data/profesi.ts` |
| Karier AI dan teknologi | `src/data/karier.ts` |
| Panduan AI (alat dan contoh perintah) | `src/data/panduan-ai.ts` |
| Alumni dan video alumni | `src/data/alumni.ts`, foto di `public/foto/alumni/` |
| FAQ | `src/data/faq.ts` |
| Isi halaman Untuk Perusahaan | `src/data/perusahaan.ts` |
| Logo tempat kerja dan magang alumni | `src/data/tempat-kerja.ts`, logo di `public/logo/tempat-kerja/` |
| Merek ekosistem (peluang magang) | `src/data/ekosistem.ts`, logo di `public/logo/ekosistem/` |
| Logo UMKM dalam ekosistem | `src/data/umkm.ts`, logo di `public/logo/umkm/` |
| Karya web peserta | `src/data/karya.ts`, gambar di `public/karya/` |
| Foto | `public/foto/` (JPG, ukuran kecilnya dibuat otomatis saat build) |
| Logo | `public/logo-tekno-ai.png` (untuk latar gelap) |
| Warna | bagian atas `src/app/globals.css` |

Perintah: `npm install`, `npm run dev`, `npm run build`, `npm run lint`,
dan `npm run cek-isi` untuk melihat data yang masih `[PERLU DIISI]`. Penanda itu tidak tampil
di website; pengunjung diarahkan bertanya sampai datanya diisi.
